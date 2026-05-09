'use client'

import { motion } from 'framer-motion'
import { Star, Plus, Minus, ShoppingCart } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { FoodItem } from '@/data/foodData'
import { useState } from 'react'
import SafeImage from '@/components/SafeImage'


interface FoodCardProps {
  item: FoodItem
}

export default function FoodCard({ item }: FoodCardProps) {
  const { addToCart, items } = useCart()
  const [isAdded, setIsAdded] = useState(false)
  
  const cartItem = items.find(i => i.id === item.id)
  const quantity = cartItem?.quantity || 0

  const handleAddToCart = () => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <SafeImage
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 hover:scale-110"
        />

        {item.popular && (
          <span className="absolute top-3 left-3 bg-accent text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
            Popular
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
          <div className="flex items-center gap-1">
            <Star className="text-accent fill-accent" size={16} />
            <span className="text-sm font-medium text-gray-600">{item.rating}</span>
          </div>
        </div>

        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">Rs. {item.price}</span>
          
          {quantity > 0 ? (
            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-dark"
              >
                <Minus size={16} />
              </motion.button>
              <span className="font-bold text-gray-800 w-6 text-center">{quantity}</span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-dark"
              >
                <Plus size={16} />
              </motion.button>
            </div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className={`px-4 py-2 rounded-full font-semibold flex items-center gap-2 transition-all ${
                isAdded
                  ? 'bg-green-500 text-white'
                  : 'bg-primary text-white hover:bg-primary-dark'
              }`}
            >
              <ShoppingCart size={18} />
              {isAdded ? 'Added!' : 'Add to Cart'}
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
