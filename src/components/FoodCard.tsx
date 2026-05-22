'use client'

import { Star, ShoppingCart, Plus } from 'lucide-react'
import { FoodItem } from '@/data/foodData'
import { useCart } from '@/context/CartContext'
import SafeImage from './SafeImage'
import Button from './Button'
import { formatPrice } from '@/lib/utils'
import { toast } from 'react-hot-toast'
import { motion } from 'framer-motion'

interface FoodCardProps {
  food: FoodItem
}

export default function FoodCard({ food }: FoodCardProps) {
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image,
    })
    toast.success(`${food.name} added to cart!`, {
      icon: '🛒',
      style: {
        borderRadius: '12px',
        background: '#1a1a1a',
        color: '#fff',
        border: '1px solid #262626',
      },
    })
  }

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="glass-card group flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-premium-lg border border-border hover:border-primary/50"
    >
      {/* Image Container */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <SafeImage
          src={food.image}
          alt={food.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-md px-3 py-1 rounded-full border border-border flex items-center space-x-1">
          <Star size={14} className="text-primary fill-primary" />
          <span className="text-xs font-bold text-white">{food.rating}</span>
        </div>
        {food.popular && (
          <div className="absolute top-4 left-4 bg-primary text-secondary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-orange-glow">
            Popular
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex-grow">
          <p className="text-[10px] uppercase font-bold tracking-widest text-primary mb-2">
            {food.category}
          </p>
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors line-clamp-1">
            {food.name}
          </h3>
          <p className="text-text-secondary text-sm line-clamp-2 mb-4">
            {food.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
          <div>
            <p className="text-[10px] text-text-muted uppercase font-bold tracking-widest">Price</p>
            <p className="text-xl font-black text-white">{formatPrice(food.price)}</p>
          </div>
          <Button
            size="sm"
            className="rounded-full w-10 h-10 p-0"
            onClick={handleAddToCart}
          >
            <Plus size={20} />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
