// static server with byte-range support (video seeking needs 206 responses)
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const [root, port] = process.argv.slice(2);
const T={html:"text/html; charset=utf-8",js:"text/javascript",css:"text/css",webp:"image/webp",avif:"image/avif",png:"image/png",jpg:"image/jpeg",svg:"image/svg+xml",ico:"image/x-icon",woff2:"font/woff2",woff:"font/woff",mp4:"video/mp4",txt:"text/plain",xml:"application/xml"};
http.createServer((q,s)=>{let u=decodeURIComponent(q.url.split("?")[0]);let f=path.join(root,path.normalize(u));if(!f.startsWith(path.resolve(root))){s.writeHead(403);return s.end()}
 if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,"index.html");
 if(!fs.existsSync(f)){s.writeHead(404,{"content-type":T.html});return s.end(fs.existsSync(path.join(root,"404.html"))?fs.readFileSync(path.join(root,"404.html")):"404")}
 const n=fs.statSync(f).size,h={"content-type":T[path.extname(f).slice(1)]||"application/octet-stream","accept-ranges":"bytes","cache-control":"no-store"};
 const m=/bytes=(\d*)-(\d*)/.exec(q.headers.range||"");
 if(m){const a=m[1]?+m[1]:n-+m[2],b=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;s.writeHead(206,{...h,"content-range":`bytes ${a}-${b}/${n}`,"content-length":b-a+1});return fs.createReadStream(f,{start:a,end:b}).pipe(s)}
 s.writeHead(200,{...h,"content-length":n});fs.createReadStream(f).pipe(s)}).listen(+port,"127.0.0.1");
