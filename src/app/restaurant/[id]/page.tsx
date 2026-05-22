'use client'

import { useParams } from 'next/navigation'
import { foodItems, categories } from '@/data/foodData'
import FoodCard from '@/components/FoodCard'
import SectionHeading from '@/components/SectionHeading'
import SafeImage from '@/components/SafeImage'
import { Star, Clock, MapPin, Phone, Info, ChevronLeft } from 'lucide-react'
import Button from '@/components/Button'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function RestaurantDetailsPage() {
  const params = useParams()
  const id = params.id as string

  // Mock restaurant data based on category
  const category = categories.find(c => c.id === id) || categories[0]
  const items = foodItems.filter(item => item.category === category.id)

  return (
    <div className="pt-24 pb-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link href="/menu" className="inline-flex items-center text-text-secondary hover:text-primary mb-8 transition-colors group">
          <ChevronLeft size={20} className="mr-1 group-hover:-translate-x-1 transition-transform" />
          Back to Menu
        </Link>

        {/* Hero Banner */}
        <div className="relative h-[300px] md:h-[400px] rounded-[3rem] overflow-hidden mb-12 shadow-premium-lg border border-border">
          <SafeImage
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=600&fit=crop"
            alt="Restaurant Header"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          
          <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center space-x-2 bg-primary text-secondary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 shadow-orange-glow">
                Open Now
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
                {category.name} <span className="text-primary">Kitchen</span>
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-white/80">
                <div className="flex items-center">
                  <Star size={18} className="text-primary fill-primary mr-2" />
                  4.8 (500+ Ratings)
                </div>
                <div className="flex items-center">
                  <Clock size={18} className="text-primary mr-2" />
                  25-35 min
                </div>
                <div className="flex items-center">
                  <MapPin size={18} className="text-primary mr-2" />
                  Gulshan-e-Iqbal, Karachi
                </div>
              </div>
            </div>
            <div className="flex space-x-4">
              <Button variant="outline" size="sm" className="rounded-full w-12 h-12 p-0">
                <Phone size={20} />
              </Button>
              <Button variant="outline" size="sm" className="rounded-full w-12 h-12 p-0">
                <Info size={20} />
              </Button>
            </div>
          </div>
        </div>

        {/* Menu Section */}
        <section>
          <div className="flex items-center justify-between mb-12">
            <SectionHeading
              title="Restaurant Menu"
              subtitle="Fresh & Delicious"
              className="mb-0"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {items.map((food, index) => (
              <motion.div
                key={food.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <FoodCard food={food} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
