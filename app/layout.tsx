import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "SICT Timetable PDF Studio",
  description: "Create clear, professional academic timetables ready for PDF export.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body>{children}</body>
    </html>
  )
}
