import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SuperBrain - AI Model Comparison',
  description: 'Ask every major AI model the same question and compare answers side by side',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}
