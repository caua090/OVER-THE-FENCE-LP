import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "./smooth-scroll";
export const metadata: Metadata = { title: "Over the Fence | Rock sem cercas", description: "Conheça o som e a energia ao vivo da banda Over the Fence.", icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/media/logo-banda.png` } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt-BR"><body><SmoothScroll /><div id="smooth-wrapper"><div id="smooth-content">{children}</div></div></body></html>; }
