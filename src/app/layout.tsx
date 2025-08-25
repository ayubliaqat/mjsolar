import './globals.css'
import { ReactNode } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="w-full">
        <Header />
        <main className="w-full">{children}</main>
        <Footer/>
      </body>
    </html>
  )
}
