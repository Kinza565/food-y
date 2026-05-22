import Link from 'next/link'
import Button from '@/components/Button'

export default function NotFound() {
  return (
    <div className="pt-32 pb-24 px-4 min-h-[70vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-9xl font-black text-primary mb-4">404</h1>
      <h2 className="text-3xl font-bold text-white mb-6">Page Not Found</h2>
      <p className="text-text-secondary mb-10 max-w-md mx-auto">
        Oops! The page you are looking for doesn't exist or has been moved.
      </p>
      <Link href="/">
        <Button size="lg">Back to Home</Button>
      </Link>
    </div>
  )
}
