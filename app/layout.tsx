import type { Metadata, Viewport } from "next";
import "@fontsource-variable/mona-sans";
import "@fontsource-variable/mona-sans/wdth.css";
import "@fontsource-variable/dm-sans";
import "@fontsource/dm-mono";
import "@fontsource/dm-mono/500.css";

export const metadata: Metadata = { metadataBase: new URL("https://software.duotek.ae/") };
export const viewport: Viewport = { width:"device-width", initialScale:1, themeColor:"#151515" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
