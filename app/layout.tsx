import type { Metadata } from "next"
import { Geist, Geist_Mono, Parkinsans } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const parkinsans = Parkinsans({
  variable: "--font-parkinsans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "RaportSiswa | Platform Raport Terintegrasi Multi-tenant",
  description:
    "RaportSiswa memodernisasi pengelolaan nilai sekolah dengan workflow penilaian terpadu, audit trail, dan multi-tenant berbasis Supabase.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${parkinsans.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
