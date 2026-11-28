import type { Metadata } from "next";
import NavbarCom from 'src/app/_components/navbar/page'
import "./globals.css";
import { ThemeModeScript } from "flowbite-react";
import React from 'react'

export const metadata:Metadata ={
  title: 'home',
  description:'helloooooo'
} 

export default function layout({children}:LayoutProps<"/">) {
  return (
    <html
    lang="en"
    className="antialiased h-full"
    >
       <head>
        <ThemeModeScript />
      </head>
      <body>
        <NavbarCom />
        {children}
      </body>
    </html>
  )
}
