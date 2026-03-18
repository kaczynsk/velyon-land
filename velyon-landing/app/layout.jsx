import './globals.css'

export const metadata = {
  title: 'VELYON - AI-Powered Client Acquisition for Agencies',
  description: 'Stop chasing clients. VELYON finds, researches, and crafts personalized outreach for your perfect prospects.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
