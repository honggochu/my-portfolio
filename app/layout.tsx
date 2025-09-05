import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Joshua's World - Portfolio",
  description: 'An Interaction Designer who is enthusiastic about creating engaging and delightful digital experiences.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
