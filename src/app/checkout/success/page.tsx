'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, ShoppingBag, ArrowRight, Star, Clock, MapPin } from 'lucide-react'
import Button from '@/components/Button'
import Link from 'next/link'
import SectionHeading from '@/components/SectionHeading'

export default function OrderSuccessPage() {
  const orderNumber = Math.floor(100000 + Math.random() * 900000)

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen flex items-center justify-center">
      <div className="max-w-3xl w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 md:p-12 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
            className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-orange-glow"
          >
            <CheckCircle2 size={48} className="text-secondary" />
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Order Placed <span className="text-primary">Successfully!</span>
          </h1>
          <p className="text-text-secondary text-lg mb-8 max-w-lg mx-auto">
            Thank you for choosing Foody. Your delicious meal is being prepared and will be delivered shortly.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-secondary p-4 rounded-2xl border border-border">
              <p className="text-[10px] uppercase font-bold text-text-muted tracking-widest mb-1">Order Number</p>
              <p className="text-lg font-bold text-white">#{orderNumber}</p>
            </div>
            <div className="bg-secondary p-4 rounded-2xl border border-border">
              <p className="text-[10px] uppercase font-bold text-text-muted tracking-widest mb-1">Estimated Time</p>
              <p className="text-lg font-bold text-white">25-35 Mins</p>
            </div>
            <div className="bg-secondary p-4 rounded-2xl border border-border">
              <p className="text-[10px] uppercase font-bold text-text-muted tracking-widest mb-1">Delivery Status</p>
              <p className="text-lg font-bold text-primary">Preparing</p>
            </div>
          </div>

          <div className="space-y-4">
             <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link href="/menu" className="flex-grow">
                  <Button variant="outline" className="w-full py-4 group">
                    <ShoppingBag size={20} className="mr-2" />
                    Order More
                  </Button>
                </Link>
                <Link href="/" className="flex-grow">
                  <Button className="w-full py-4 group">
                    Track Order
                    <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
             </div>
          </div>

          <div className="mt-12 pt-12 border-t border-border">
            <p className="text-text-muted text-sm mb-6">Need help with your order?</p>
            <div className="flex items-center justify-center space-x-8">
              <Link href="/contact" className="text-sm font-bold text-white hover:text-primary transition-colors uppercase tracking-widest">
                Support
              </Link>
              <Link href="/about" className="text-sm font-bold text-white hover:text-primary transition-colors uppercase tracking-widest">
                FAQ
              </Link>
              <Link href="#" className="text-sm font-bold text-white hover:text-primary transition-colors uppercase tracking-widest">
                Policy
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
