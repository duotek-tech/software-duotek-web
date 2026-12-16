import type { Metadata, Viewport } from "next";
import "@fontsource-variable/mona-sans/wdth.css";
import "@fontsource-variable/dm-sans";
import "@fontsource/dm-mono";
import "@fontsource/dm-mono/500.css";

export const metadata: Metadata = { metadataBase: new URL("https://software.duotek.ae/") };
export const viewport: Viewport = { width:"device-width", initialScale:1, themeColor:"#151515" };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=window.location.pathname;if((p==="/"||p==="/index.html")&&window.scrollY<=40&&(!window.location.hash||window.location.hash==="#home")&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-hero-prep","1");}}catch(e){}})();`,
          }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
