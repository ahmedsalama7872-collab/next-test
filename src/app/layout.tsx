import type { Metadata } from "next";
import NavbarCom from 'src/app/_components/navbar/page'
import "./globals.css";

import React from 'react'

export default function layout({children}:LayoutProps<"/">) {
  return (
    <html
    lang="en"
    className={`antialiased h-full `}
    >
      <body>
        <NavbarCom />
        {children}
      </body>
    </html>
  )
}
