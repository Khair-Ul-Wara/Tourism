import './globals.css'

export const metadata = {
  title: 'LahoreStay',
  description: 'Find and book hotels in Lahore',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}