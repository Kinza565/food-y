'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/context/CartContext'
import Button from '@/components/Button'
import SectionHeading from '@/components/SectionHeading'
import SafeImage from '@/components/SafeImage'
import { formatPrice } from '@/lib/utils'
import { CreditCard, Truck, ShieldCheck, MapPin, Phone, User, Mail, ChevronRight } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Karachi',
    paymentMethod: 'cod',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (items.length === 0) {
      toast.error('Your cart is empty!')
      return
    }

    setIsLoading(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    setIsLoading(false)
    toast.success('Order placed successfully!', {
      duration: 5000,
      icon: '🎉',
    })
    clearCart()
    router.push('/checkout/success')
  }

  if (items.length === 0 && !isLoading) {
    return (
      <div className="pt-32 pb-24 px-4 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center border border-border mb-6">
          <Truck size={40} className="text-text-muted" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Your cart is empty</h2>
        <p className="text-text-secondary mb-8">Add some items to your cart before checking out.</p>
        <Link href="/menu">
          <Button>Back to Menu</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Complete Your Order"
          subtitle="Checkout"
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8">
              {/* Delivery Info */}
              <div className="glass-card p-8">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Delivery Information</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-secondary uppercase tracking-wider">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                      <input
                        required
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-secondary border border-border rounded-xl pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-secondary uppercase tracking-wider">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full bg-secondary border border-border rounded-xl pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-secondary uppercase tracking-wider">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+92 300 1234567"
                        className="w-full bg-secondary border border-border rounded-xl pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-secondary uppercase tracking-wider">City</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                      <select
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full bg-secondary border border-border rounded-xl pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                      >
                        <option value="Karachi">Karachi</option>
                        <option value="Lahore">Lahore</option>
                        <option value="Islamabad">Islamabad</option>
                      </select>
                    </div>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-bold text-text-secondary uppercase tracking-wider">Complete Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                      <input
                        required
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="House #, Street Name, Area..."
                        className="w-full bg-secondary border border-border rounded-xl pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="glass-card p-8">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <CreditCard size={20} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Payment Method</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${formData.paymentMethod === 'cod' ? 'bg-primary/5 border-primary shadow-orange-glow' : 'bg-secondary border-border hover:border-primary/50'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center border border-border">
                        <Truck className={formData.paymentMethod === 'cod' ? 'text-primary' : 'text-text-muted'} size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-white">Cash on Delivery</p>
                        <p className="text-xs text-text-secondary">Pay when you receive</p>
                      </div>
                    </div>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                      className="hidden"
                    />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${formData.paymentMethod === 'cod' ? 'border-primary' : 'border-border'}`}>
                      {formData.paymentMethod === 'cod' && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                    </div>
                  </label>

                  <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${formData.paymentMethod === 'card' ? 'bg-primary/5 border-primary shadow-orange-glow' : 'bg-secondary border-border hover:border-primary/50'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center border border-border">
                        <CreditCard className={formData.paymentMethod === 'card' ? 'text-primary' : 'text-text-muted'} size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-white">Credit / Debit Card</p>
                        <p className="text-xs text-text-secondary">Safe & Secure online payment</p>
                      </div>
                    </div>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleInputChange}
                      className="hidden"
                    />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${formData.paymentMethod === 'card' ? 'border-primary' : 'border-border'}`}>
                      {formData.paymentMethod === 'card' && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                    </div>
                  </label>
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="space-y-8">
            <div className="glass-card p-8 sticky top-32">
              <h3 className="text-xl font-bold text-white mb-8 border-b border-border pb-4">Order Summary</h3>
              
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto premium-scrollbar pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex space-x-4">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-border">
                      <SafeImage src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-grow flex flex-col justify-center">
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-bold text-white line-clamp-1">{item.name}</h4>
                        <span className="text-xs font-bold text-primary">x{item.quantity}</span>
                      </div>
                      <p className="text-sm font-black text-text-secondary mt-1">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t border-border pt-6">
                <div className="flex justify-between text-text-secondary">
                  <span>Subtotal</span>
                  <span className="font-bold text-white">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Delivery Fee</span>
                  <span className="font-bold text-primary">FREE</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Tax (0%)</span>
                  <span className="font-bold text-white">{formatPrice(0)}</span>
                </div>
                <div className="pt-4 border-t border-border flex justify-between items-end">
                  <div>
                    <p className="text-sm text-text-muted uppercase font-bold tracking-widest">Grand Total</p>
                    <p className="text-3xl font-black text-primary">{formatPrice(totalPrice)}</p>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                form="checkout-form"
                isLoading={isLoading}
                className="w-full mt-8 py-5 text-lg group"
              >
                Place Order Now
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>

              <div className="mt-6 flex items-center justify-center space-x-2 text-text-muted">
                <ShieldCheck size={16} />
                <span className="text-[10px] uppercase font-bold tracking-widest">Secure 256-bit SSL encrypted payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
