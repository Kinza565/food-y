'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, Lock, Chrome, Github, ArrowRight, ShieldCheck } from 'lucide-react'
import Button from '@/components/Button'
import Input from '@/components/Input'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Mock authentication
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    toast.success('Welcome back to Foody!', {
      icon: '👋',
      style: {
        borderRadius: '12px',
        background: '#1a1a1a',
        color: '#fff',
        border: '1px solid #262626',
      },
    })
    router.push('/')
  }

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4 relative overflow-hidden bg-background">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform translate-x-1/2 -z-10" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-accent/5 skew-x-12 transform -translate-x-1/2 -z-10" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 blur-[120px] rounded-full -z-10" />

      <div className="w-full max-w-[450px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 md:p-10 relative overflow-hidden shadow-premium-lg"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />
          
          <div className="text-center mb-10">
            <Link href="/" className="inline-block mb-6">
              <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mx-auto shadow-orange-glow transform hover:rotate-12 transition-transform duration-300">
                <span className="text-secondary font-black text-3xl">F</span>
              </div>
            </Link>
            <h1 className="text-3xl font-black text-white mb-2 tracking-tight">Welcome Back</h1>
            <p className="text-text-secondary text-sm">Please enter your details to sign in.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email Address"
              type="email"
              icon={Mail}
              placeholder="name@company.com"
              required
            />
            
            <div className="space-y-1">
              <Input
                label="Password"
                type="password"
                icon={Lock}
                placeholder="••••••••"
                required
              />
              <div className="flex justify-end">
                <Link href="#" className="text-xs font-bold text-primary hover:text-primary-hover transition-colors">
                  Forgot Password?
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-2 ml-1">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 rounded border-border bg-secondary text-primary focus:ring-primary focus:ring-offset-background"
              />
              <label htmlFor="remember" className="text-sm text-text-secondary font-medium cursor-pointer">
                Remember me for 30 days
              </label>
            </div>

            <Button isLoading={isLoading} className="w-full py-4 text-lg font-bold group">
              Sign In
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
          </form>

          <div className="relative my-8 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest">
              <span className="bg-[#121212] px-4 text-text-muted">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center space-x-2 py-3.5 bg-secondary border border-border rounded-xl hover:bg-secondary-lighter transition-all duration-300 group">
              <Chrome size={20} className="group-hover:text-primary transition-colors" />
              <span className="text-sm font-bold">Google</span>
            </button>
            <button className="flex items-center justify-center space-x-2 py-3.5 bg-secondary border border-border rounded-xl hover:bg-secondary-lighter transition-all duration-300 group">
              <Github size={20} className="group-hover:text-white transition-colors" />
              <span className="text-sm font-bold">Github</span>
            </button>
          </div>

          <div className="mt-10 pt-8 border-t border-border text-center">
            <p className="text-text-secondary text-sm">
              Don't have an account?{' '}
              <Link href="/signup" className="text-primary font-bold hover:underline">
                Create Account
              </Link>
            </p>
          </div>

          <div className="mt-6 flex items-center justify-center space-x-2 text-text-muted">
            <ShieldCheck size={14} />
            <span className="text-[10px] uppercase font-bold tracking-widest">Secure 256-bit SSL encryption</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
