import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import Navbar from '@/components/Navbar'
import CartSidebar from '@/components/CartSidebar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'FoodWagon - Delicious Food Delivered Fresh',
  description: 'Order your favorite meals online. Fresh, hot, and delicious food delivered to your doorstep.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <CartSidebar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
