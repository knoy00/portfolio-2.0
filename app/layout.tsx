import type { Metadata } from 'next'
import { JetBrains_Mono, Raleway } from 'next/font/google'
import './globals.css'

const sans = Raleway({ subsets: ['latin'], variable: '--ff-sans' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--ff-mono' })

export const metadata: Metadata = {
  title: 'Kelvin Yeboah | Frontend developer',
  description:
    'Frontend developer in Ghana building dashboards, tables and reports for payroll, verification and compliance products.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="bg-white font-sans text-zinc-900 antialiased">{children}</body>
    </html>
  )
}
