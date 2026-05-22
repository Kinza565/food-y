'use client'

import { motion } from 'framer-motion'
import { Search, MapPin, ArrowRight, Star, Clock, ShieldCheck, Zap } from 'lucide-react'
import { foodItems, categories, testimonials } from '@/data/foodData'
import FoodCard from '@/components/FoodCard'
import SectionHeading from '@/components/SectionHeading'
import Button from '@/components/Button'
import SafeImage from '@/components/SafeImage'
import Link from 'next/link'

export default function Home() {
  const popularFoods = foodItems.filter((item) => item.popular)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent -z-10" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-surface border border-border px-4 py-2 rounded-full mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-text-secondary">
                Fastest Delivery in Karachi
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              Don't Wait, Just <br />
              <span className="premium-gradient-text italic">Order & Eat.</span>
            </h1>
            <p className="text-lg text-text-secondary mb-10 max-w-lg">
              Premium food delivery service bringing your favorite meals right to your doorstep. Fresh, hot, and delicious.
            </p>

            {/* Search / Location Bar */}
            <div className="flex flex-col sm:flex-row p-2 bg-secondary border border-border rounded-2xl shadow-premium-lg max-w-xl mb-8">
              <div className="flex-grow flex items-center px-4 py-3 border-b sm:border-b-0 sm:border-r border-border">
                <MapPin className="text-primary mr-3" size={20} />
                <input
                  type="text"
                  placeholder="Enter your location"
                  className="bg-transparent border-none outline-none text-white w-full text-sm"
                />
              </div>
              <Button className="sm:ml-2 mt-2 sm:mt-0 px-8 py-4">
                Find Food
              </Button>
            </div>

            <div className="flex items-center space-x-8">
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white">50k+</span>
                <span className="text-xs text-text-muted uppercase font-bold tracking-wider">Happy Customers</span>
              </div>
              <div className="h-10 w-[1px] bg-border" />
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white">4.8</span>
                <div className="flex items-center space-x-1">
                  <Star size={12} className="text-primary fill-primary" />
                  <span className="text-xs text-text-muted uppercase font-bold tracking-wider">Avg Rating</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 w-full aspect-square max-w-[500px] mx-auto">
              <SafeImage
                src="/images/cheese-burger.jpg"
                alt="Classic Cheese Burger"
                fill
                className="object-contain drop-shadow-[0_20px_50px_rgba(255,184,0,0.3)]"
              />
            </div>
            {/* Decorative Floating Cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute top-10 right-0 glass-card p-4 flex items-center space-x-3 z-20 shadow-premium-lg"
            >
              <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                <ShieldCheck className="text-green-500" size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">100% Safe</p>
                <p className="text-[10px] text-text-secondary">Quality Certified</p>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 0.5 }}
              className="absolute bottom-10 left-0 glass-card p-4 flex items-center space-x-3 z-20 shadow-premium-lg"
            >
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                <Clock className="text-primary" size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">30 Mins</p>
                <p className="text-[10px] text-text-secondary">Fastest Delivery</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="Popular Categories"
            subtitle="Explore by Food Type"
            centered
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link
                  href={`/menu?category=${category.id}`}
                  className="group flex flex-col items-center p-8 rounded-3xl bg-secondary border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-orange-glow"
                >
                  <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest text-center group-hover:text-primary">
                    {category.name}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Foods Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <SectionHeading
              title="Our Most Popular Dishes"
              subtitle="Best Sellers"
              className="mb-0"
            />
            <Link href="/menu">
              <Button variant="ghost" className="hidden sm:flex group">
                View Full Menu
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularFoods.map((food, index) => (
              <motion.div
                key={food.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <FoodCard food={food} />
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center sm:hidden">
            <Link href="/menu">
              <Button variant="outline" className="w-full">
                View Full Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-secondary border-y border-border">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 border border-primary/20">
              <Zap className="text-primary" size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Super Fast Delivery</h3>
            <p className="text-text-secondary text-sm">
              We deliver your food in less than 30 minutes. Freshness guaranteed.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 border border-accent/20">
              <ShieldCheck className="text-accent" size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">100% Secure Payments</h3>
            <p className="text-text-secondary text-sm">
              Multiple payment options with industry-standard security encryption.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20">
              <MapPin className="text-blue-500" size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Live Order Tracking</h3>
            <p className="text-text-secondary text-sm">
              Track your order in real-time from the kitchen to your doorstep.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading
            title="What Our Customers Say"
            subtitle="Testimonials"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-8 relative"
              >
                <div className="flex items-center space-x-1 text-primary mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-white italic mb-8 leading-relaxed">
                  "{t.comment}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary">
                    <SafeImage src={t.image} alt={t.name} fill />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-text-muted uppercase font-bold tracking-widest">Verified Customer</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-primary to-accent rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-orange-glow">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/10 -skew-x-12 transform translate-x-1/2" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black text-secondary mb-6 leading-tight">
                Get the best experience with our App
              </h2>
              <p className="text-secondary/80 text-lg mb-10 font-medium">
                Download the Foody app for faster ordering, exclusive deals, and real-time order tracking.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="bg-secondary text-white px-8 py-4 rounded-2xl flex items-center justify-center space-x-3 hover:bg-secondary-dark transition-all duration-300">
                  <span className="text-left">
                    <p className="text-[10px] uppercase font-bold opacity-60">Download on the</p>
                    <p className="text-xl font-bold">App Store</p>
                  </span>
                </button>
                <button className="bg-secondary text-white px-8 py-4 rounded-2xl flex items-center justify-center space-x-3 hover:bg-secondary-dark transition-all duration-300">
                  <span className="text-left">
                    <p className="text-[10px] uppercase font-bold opacity-60">Get it on</p>
                    <p className="text-xl font-bold">Google Play</p>
                  </span>
                </button>
              </div>
            </div>
            <div className="relative hidden lg:block h-[500px]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-[500px] bg-secondary rounded-[3rem] border-[8px] border-secondary-dark shadow-2xl relative overflow-hidden">
                   <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-secondary-dark rounded-b-3xl z-20" />
                   <SafeImage
                     src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=800&fit=crop"
                     alt="App Experience"
                     fill
                     className="object-cover"
                   />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
