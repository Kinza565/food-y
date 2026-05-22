'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Lock, User, Github, Chrome } from 'lucide-react'
import Button from './Button'
import { toast } from 'react-hot-toast'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  initialMode?: 'login' | 'signup'
}

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsLoading(false)
    toast.success(mode === 'login' ? 'Welcome back!' : 'Account created successfully!')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[110]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[111] px-4"
          >
            <div className="glass-card p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full -mr-16 -mt-16" />
              
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-text-secondary hover:text-white transition-colors rounded-lg hover:bg-surface"
              >
                <X size={20} />
              </button>

              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-orange-glow">
                  <span className="text-secondary font-black text-3xl">F</span>
                </div>
                <h2 className="text-3xl font-black text-white">
                  {mode === 'login' ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p className="text-text-secondary text-sm mt-2">
                  {mode === 'login' ? 'Enter your details to access your account' : 'Join the premium food experience'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text-secondary uppercase tracking-wider ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                      <input
                        required
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-secondary border border-border rounded-xl pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors text-sm"
                      />
                    </div>
                  </div>
                )}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                    <input
                      required
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-secondary border border-border rounded-xl pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider ml-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                    <input
                      required
                      type="password"
                      placeholder="••••••••"
                      className="w-full bg-secondary border border-border rounded-xl pl-12 pr-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors text-sm"
                    />
                  </div>
                </div>

                <Button isLoading={isLoading} className="w-full py-4 font-bold text-lg mt-2">
                  {mode === 'login' ? 'Sign In' : 'Sign Up'}
                </Button>
              </form>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest">
                  <span className="bg-surface px-4 text-text-muted">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center space-x-2 py-3 bg-secondary border border-border rounded-xl hover:bg-secondary-lighter transition-colors">
                  <Chrome size={18} />
                  <span className="text-sm font-bold">Google</span>
                </button>
                <button className="flex items-center justify-center space-x-2 py-3 bg-secondary border border-border rounded-xl hover:bg-secondary-lighter transition-colors">
                  <Github size={18} />
                  <span className="text-sm font-bold">Github</span>
                </button>
              </div>

              <p className="text-center text-sm text-text-secondary mt-8">
                {mode === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
                <button
                  onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                  className="text-primary font-bold hover:underline"
                >
                  {mode === 'login' ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
