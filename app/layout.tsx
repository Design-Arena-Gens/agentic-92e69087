import type { Metadata } from 'next'
import './globals.css'
import { TopNav } from '../components/TopNav'

export const metadata: Metadata = {
  title: 'BizStore - Inventory & Invoicing',
  description: 'Inventory management, invoices, analytics, and alerts',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <TopNav />
        <main className="container-page py-6">{children}</main>
      </body>
    </html>
  )
}
