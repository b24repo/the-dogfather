import './globals.css'

export const metadata = {
  title: 'The Dogfather - Premium Pet Store in Jaipur',
  description: 'Jaipur\'s favorite pet store with 950+ reviews. Quality pets, food, accessories & grooming services.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
