import type { Metadata } from "next";
import NavbarCom from 'src/app/_components/navbar/page'
import "./globals.css";
import React from 'react'
import { Geist } from "next/font/google";
import { cn } from "src/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata:Metadata ={
  title: 'home',
  description:'helloooooo'
} 

export default function layout({children}:LayoutProps<"/">) {
  return (
    <html
    lang="en"
    className={cn("antialiased h-full", "font-sans", geist.variable)}
    >
       <head>
      </head>
      <body>
        <NavbarCom />
        {children}
      </body>
    </html>
  )
}
