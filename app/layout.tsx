import type React from "react"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import type { Metadata } from "next"

import { Crimson_Text, Inter } from "next/font/google"

const _crimsonText = Crimson_Text({ weight: ["400", "600", "700"], subsets: ["latin"] })
const _inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "KKMotorworld - Premium Car Sales",
  description: "Discover your perfect vehicle at KKMotorworld - Premium automotive dealer",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${_crimsonText.className}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
