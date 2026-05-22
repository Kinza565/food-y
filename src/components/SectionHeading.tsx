import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export default function SectionHeading({ title, subtitle, centered, className }: SectionHeadingProps) {
  return (
    <div className={cn('mb-12', centered && 'text-center', className)}>
      {subtitle && (
        <p className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-3 animate-fade-in">
          {subtitle}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight">
        {title}
      </h2>
      {centered && (
        <div className="h-1.5 w-20 bg-primary mx-auto mt-6 rounded-full shadow-orange-glow" />
      )}
    </div>
  )
}
