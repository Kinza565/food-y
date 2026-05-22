'use client'

import { InputHTMLAttributes, forwardRef, useState } from 'react'
import { Eye, EyeOff, LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: LucideIcon
  type?: 'text' | 'password' | 'email' | 'tel' | 'number'
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, icon: Icon, type = 'text', ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false)
    const isPassword = type === 'password'
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type

    return (
      <div className="w-full space-y-2">
        {label && (
          <label className="text-xs font-bold text-text-secondary uppercase tracking-widest ml-1">
            {label}
          </label>
        )}
        <div className="relative group">
          {Icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors">
              <Icon size={18} />
            </div>
          )}
          <input
            ref={ref}
            type={inputType}
            className={cn(
              'w-full bg-secondary border border-border rounded-xl py-3.5 px-4 text-white placeholder:text-text-muted focus:outline-none focus:border-primary transition-all duration-200 text-sm shadow-premium-sm',
              Icon && 'pl-12',
              isPassword && 'pr-12',
              error && 'border-accent focus:border-accent',
              className
            )}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>
        {error && <p className="text-xs font-medium text-accent ml-1 animate-fade-in">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
