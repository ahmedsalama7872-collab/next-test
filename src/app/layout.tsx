import type { Metadata } from "next";
import NavbarCom from 'src/app/_components/navbar/page'
import "./globals.css";
import { ThemeModeScript } from "flowbite-react";
import React from 'react'

export default function layout({children}:LayoutProps<"/">) {
  return (
    <html
    lang="en"
    className="antialiased h-full dark"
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
