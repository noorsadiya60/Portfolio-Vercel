import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Noor Sadiya | DevOps Lead & Cloud Engineer',
  description: 'Portfolio of Noor Sadiya — DevOps Lead with 8+ years of expertise in AWS, Kubernetes, Terraform, CI/CD, and cloud infrastructure.',
  keywords: ['DevOps', 'Cloud Engineer', 'AWS', 'Kubernetes', 'Terraform', 'Jenkins', 'Docker'],
  openGraph: {
    title: 'Noor Sadiya | DevOps Lead & Cloud Engineer',
    description: 'DevOps/Cloud Engineer with 8+ years of expertise in cloud infrastructure, CI/CD automation, and infrastructure as code.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  )
}
