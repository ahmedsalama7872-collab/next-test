import type { Metadata } from "next";
import NavbarCom from 'src/app/_components/navbar/page'
import "./globals.css";
import React from 'react'
import { Geist, Inter } from "next/font/google";
import { cn } from "src/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata:Metadata ={
  title: 'home',
  description:'helloooooo'
} 

export default function layout({children}:LayoutProps<"/">) {
  return (
    <html
    lang="en"
    className={cn("antialiased h-full", "font-sans", inter.variable)}
    >
       <head>
      </head>
      <body>
        <div className="w-[90%] mx-auto">
          
        <NavbarCom/>
        {children}
        </div>
      </body>
    </html>
  )
}
