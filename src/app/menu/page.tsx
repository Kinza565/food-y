'use client'

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search, ChevronDown } from 'lucide-react'
import { foodItems, categories } from '@/data/foodData'
import FoodCard from '@/components/FoodCard'
import SectionHeading from '@/components/SectionHeading'
import Button from '@/components/Button'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

function MenuContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') || 'all'

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [sortBy, setSortBy] = useState('popular')

  const filteredItems = useMemo(() => {
    return foodItems
      .filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
        return matchesSearch && matchesCategory
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price
        if (sortBy === 'price-high') return b.price - a.price
        if (sortBy === 'rating') return b.rating - a.rating
        return b.popular ? 1 : -1
      })
  }, [searchQuery, selectedCategory, sortBy])

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Our Delicious Menu"
          subtitle="Quality Food"
          className="mb-12"
        />

        {/* Filters & Search Bar */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          {/* Search */}
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
            <input
              type="text"
              placeholder="Search for dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-secondary border border-border rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-primary transition-colors shadow-premium-sm"
            />
          </div>

          {/* Sort & Category Toggle */}
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-secondary border border-border rounded-2xl px-6 py-4 pr-12 text-white font-medium focus:outline-none focus:border-primary transition-colors cursor-pointer shadow-premium-sm"
              >
                <option value="popular">Popularity</option>
                <option value="rating">Best Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" size={18} />
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-3 overflow-x-auto pb-6 no-scrollbar mb-8">
          <button
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 border',
              selectedCategory === 'all'
                ? 'bg-primary text-secondary border-primary shadow-orange-glow'
                : 'bg-secondary text-text-secondary border-border hover:border-primary/50'
            )}
          >
            All Items
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 border',
                selectedCategory === cat.id
                  ? 'bg-primary text-secondary border-primary shadow-orange-glow'
                  : 'bg-secondary text-text-secondary border-border hover:border-primary/50'
              )}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        {filteredItems.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((food) => (
                <motion.div
                  key={food.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <FoodCard food={food} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="py-24 text-center">
            <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center border border-border mx-auto mb-6">
              <Search size={40} className="text-text-muted" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No dishes found</h3>
            <p className="text-text-secondary">Try adjusting your search or filters to find what you're looking for.</p>
            <Button
              variant="outline"
              className="mt-8"
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
              }}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-white">Loading Menu...</div>}>
      <MenuContent />
    </Suspense>
  )
}
