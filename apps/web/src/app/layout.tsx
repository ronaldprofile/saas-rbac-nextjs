import type { Metadata } from "next"
import "./globals.css"

import { Geist } from "next/font/google"
import { Providers } from "./providers"

const geist = Geist({
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "SaaS Next.Js",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-br" suppressHydrationWarning>
      <body className={`${geist.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
