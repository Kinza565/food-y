import Link from 'next/link'
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react'
import Button from './Button'

const footerLinks = [
  {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Team', href: '/about' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { name: 'Help Center', href: '#' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
  },
  {
    title: 'Services',
    links: [
      { name: 'Delivery', href: '#' },
      { name: 'Takeaway', href: '#' },
      { name: 'Order Online', href: '/menu' },
      { name: 'Rewards', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-orange-glow">
                <span className="text-secondary font-black text-xl">F</span>
              </div>
              <span className="text-2xl font-bold tracking-tighter">
                Food<span className="text-primary">y</span>
              </span>
            </Link>
            <p className="text-text-secondary mb-8 max-w-sm">
              Premium food delivery service bringing your favorite meals right to your doorstep. Fresh, hot, and fast.
            </p>
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Subscribe to our newsletter</h4>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-surface border border-border rounded-xl px-4 py-2.5 text-sm w-full focus:outline-none focus:border-primary transition-colors"
                />
                <Button size="sm">Subscribe</Button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-text-secondary hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-border mb-8">
          <div className="flex items-center space-x-4 text-text-secondary">
            <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center border border-border">
              <Phone size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs uppercase font-bold tracking-widest text-text-muted">Call Us</p>
              <p className="text-white font-medium">+92 300 1234567</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-text-secondary">
            <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center border border-border">
              <Mail size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs uppercase font-bold tracking-widest text-text-muted">Email Us</p>
              <p className="text-white font-medium">support@foody.com</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-text-secondary">
            <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center border border-border">
              <MapPin size={18} className="text-primary" />
            </div>
            <div>
              <p className="text-xs uppercase font-bold tracking-widest text-text-muted">Our Location</p>
              <p className="text-white font-medium">123 Food Street, Karachi, Pakistan</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8">
          <p className="text-text-muted text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Foody. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <Link href="#" className="text-text-secondary hover:text-primary transition-colors">
              <Facebook size={20} />
            </Link>
            <Link href="#" className="text-text-secondary hover:text-primary transition-colors">
              <Twitter size={20} />
            </Link>
            <Link href="#" className="text-text-secondary hover:text-primary transition-colors">
              <Instagram size={20} />
            </Link>
            <Link href="#" className="text-text-secondary hover:text-primary transition-colors">
              <Youtube size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
