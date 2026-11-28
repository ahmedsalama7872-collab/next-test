import type { Metadata } from "next";
import navbar from 'src/app/_components/navbar/page'
import "./globals.css";

import React from 'react'

export default function layout({children,}:{children: React.ReactNode}) {
  return (
    <html>
      <body>
        <navbar />
        {children}
      </body>
    </html>
  )
}
