import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'OutageCost — Calculate Real Business Cost of Service Outages',
  description: 'Track your AWS, Google Cloud, and other cloud dependencies. Calculate actual revenue impact when they go down. Automate SLA credit claims.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ad5b5e9c-80a4-4375-a9b3-1c00db24218e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
