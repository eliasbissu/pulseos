import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable:"--font-geist", subsets:["latin"] });
const mono = Geist_Mono({ variable:"--font-mono", subsets:["latin"] });

export const metadata: Metadata = {
  title:"PulseOS — Inteligencia para tu negocio",
  description:"Conoce la salud de tu negocio y descubre qué hacer para mejorarla.",
  icons:{icon:"/favicon.svg"}
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="es" suppressHydrationWarning><body className={`${geist.variable} ${mono.variable}`}>{children}</body></html>
}
