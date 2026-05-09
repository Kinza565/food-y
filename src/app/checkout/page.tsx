'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

import SafeImage from '@/components/SafeImage'
import Button from '@/components/Button'
import { useCart } from '@/context/CartContext'

type PaymentMethod = 'cod' | 'card' | 'wallet'

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()

  const subtotal = useMemo(() => totalPrice, [totalPrice])
  const delivery = subtotal > 500 ? 0 : 99
  const total = subtotal + delivery

  const [isPlacing, setIsPlacing] = useState(false)
  const [placed, setPlaced] = useState(false)

  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod')

  const [formError, setFormError] = useState<string | null>(null)

  const paymentLabel: Record<PaymentMethod, string> = {
    cod: 'Cash on Delivery',
    card: 'Card (Demo)',
    wallet: 'Mobile Wallet (Demo)',
  }

  const validate = () => {
    if (items.length === 0) return 'Your cart is empty.'
    if (!fullName.trim()) return 'Please enter your name.'
    if (!phone.trim()) return 'Please enter your phone number.'
    if (!address.trim()) return 'Please enter your delivery address.'

    const digits = phone.replace(/\D/g, '')
    if (digits.length < 8) return 'Please enter a valid phone number.'

    return null
  }

  const handlePlaceOrder = async () => {
    const err = validate()
    if (err) {
      setFormError(err)
      return
    }

    setFormError(null)
    setIsPlacing(true)
    try {
      // Demo placement
      await new Promise((r) => setTimeout(r, 900))
      clearCart()
      setPlaced(true)
    } finally {
      setIsPlacing(false)
    }
  }

  if (placed) {
    return (
      <main className="min-h-screen pt-24 pb-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h1 className="text-3xl font-bold text-gray-900">Order placed 🎉</h1>
            <p className="text-gray-600 mt-2">
              Thanks for your order! Your food is being prepared.
            </p>
            <div className="mt-6 flex gap-3">
              <Link href="/menu" className="flex-1">
                <Button fullWidth variant="primary" onClick={() => {}}>
                  Back to Menu
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen pt-24 pb-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-gray-900">Checkout</h1>
            <p className="text-gray-600 mt-2">
              A premium, fast demo checkout—no payment is processed.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: items + form */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Your Items</h2>

                {items.length === 0 ? (
                  <div className="py-10 text-center text-gray-500">
                    <p className="text-lg font-medium">Your cart is empty.</p>
                    <p className="text-sm mt-2">Add items from the menu to continue.</p>
                    <div className="mt-6">
                      <Link href="/menu">
                        <Button variant="primary">Go to Menu</Button>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 bg-gray-50 rounded-xl p-3 items-center"
                      >
                        <div className="relative w-16 h-16 overflow-hidden rounded-lg bg-white flex-shrink-0">
                          <SafeImage
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-semibold text-gray-900">{item.name}</h3>
                              <p className="text-gray-600 text-sm">Rs. {item.price}</p>
                            </div>
                            <p className="font-bold text-gray-900">x{item.quantity}</p>
                          </div>
                          <p className="mt-2 text-gray-800 font-semibold">
                            Rs. {item.price * item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl shadow p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Customer Details</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-sm font-medium text-gray-700">Name</span>
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                      placeholder="e.g., Ahmed Khan"
                      autoComplete="name"
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-medium text-gray-700">Phone</span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                      placeholder="e.g., 0300 1234567"
                      autoComplete="tel"
                      inputMode="tel"
                    />
                  </label>
                </div>

                <label className="block mt-4">
                  <span className="text-sm font-medium text-gray-700">Address</span>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="mt-2 w-full min-h-[90px] rounded-xl border border-gray-200 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    placeholder="Street, House, City"
                    autoComplete="street-address"
                  />
                </label>

                <label className="block mt-4">
                  <span className="text-sm font-medium text-gray-700">Order Notes</span>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-2 w-full min-h-[70px] rounded-xl border border-gray-200 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    placeholder="Allergies, delivery instructions, etc. (optional)"
                  />
                </label>

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-gray-800 mb-3">Payment Method</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(
                      [
                        { id: 'cod', title: 'Cash on Delivery' },
                        { id: 'card', title: 'Card (Demo)' },
                        { id: 'wallet', title: 'Wallet (Demo)' },
                      ] as const
                    ).map((m) => {
                      const id = m.id as PaymentMethod
                      const active = paymentMethod === id

                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setPaymentMethod(id)}
                          className={`text-left rounded-2xl border px-4 py-3 transition-all duration-300 ${
                            active
                              ? 'border-primary/50 bg-primary/5 shadow-sm'
                              : 'border-gray-200 bg-white hover:bg-gray-50'
                          }`}
                        >
                          <div className="font-semibold text-gray-900">{m.title}</div>
                          <div className="text-xs text-gray-500 mt-1">
                            {id === 'cod'
                              ? 'Pay when you receive.'
                              : 'UI only (demo).'}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {formError && (
                  <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {formError}
                  </div>
                )}

                <div className="mt-5 md:hidden">
                  <Button
                    fullWidth
                    variant="primary"
                    disabled={items.length === 0 || isPlacing}
                    onClick={handlePlaceOrder}
                  >
                    {isPlacing ? 'Placing Order...' : 'Place Order'}
                  </Button>
                </div>
              </div>
            </div>

            {/* Right: summary */}
            <div className="bg-white rounded-2xl shadow p-6 border border-gray-100 self-start">
              <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">Rs. {subtotal}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span className="font-semibold">
                    {delivery === 0 ? 'Free' : `Rs. ${delivery}`}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Payment</span>
                  <span className="font-semibold text-gray-900">{paymentLabel[paymentMethod]}</span>
                </div>
              </div>

              <div className="border-t mt-4 pt-4 flex items-center justify-between">
                <span className="text-gray-800 font-bold">Total</span>
                <span className="text-2xl font-bold text-primary">Rs. {total}</span>
              </div>

              <div className="hidden md:block mt-6">
                <Button
                  fullWidth
                  className="mt-6"
                  disabled={items.length === 0 || isPlacing}
                  onClick={handlePlaceOrder}
                >
                  {isPlacing ? 'Placing Order...' : 'Place Order'}
                </Button>
              </div>

              <p className="text-xs text-gray-500 mt-4">
                Demo checkout: button simulates order placement and clears the cart.
              </p>

              <div className="mt-4 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 p-4 border border-primary/10">
                <div className="text-sm font-semibold text-gray-900">Pro tip</div>
                <p className="text-xs text-gray-600 mt-1">
                  Free delivery applies for orders over Rs. 500.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}


