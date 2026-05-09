'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import SafeImage from '@/components/SafeImage'

import { ArrowRight, Star, Clock, Shield, Truck } from 'lucide-react'

import Button from '@/components/Button'
import FoodCard from '@/components/FoodCard'
import { foodItems, categories, testimonials } from '@/data/foodData'

export default function Home() {
  const popularDishes = foodItems.filter(item => item.popular).slice(0, 4)
  const featuredItems = foodItems.slice(0, 6)

  return (
    <main>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1920&h=1080&fit=crop"
            alt="Delicious food background"
            fill
            className="object-cover"
            priority
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <Star className="text-accent fill-accent" size={18} />
              <span className="text-white font-medium">Premium Quality Food</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight text-shadow">
              Delicious Food,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">
                Delivered Fresh
              </span>
            </h1>

            <p className="text-xl text-gray-200 mb-8 max-w-xl">
              Enjoy your favorite meals anytime, anywhere. Fresh ingredients, authentic recipes, and lightning-fast delivery.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/menu">
                <Button size="lg" className="text-lg px-8">
                  Order Now <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="text-lg px-8 border-white text-white hover:bg-white hover:text-gray-900">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <div className="flex items-center gap-8 text-white/80">
              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={20} />
                <span>Fresh Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={20} />
                <span>Free Shipping</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary font-semibold">Popular Dishes</span>
            <h2 className="text-4xl font-bold text-gray-800 mt-2">Customer Favorites</h2>
            <p className="text-gray-600 mt-4 max-w-xl mx-auto">
              Discover our most loved dishes that keep customers coming back for more
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularDishes.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <FoodCard item={item} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/menu">
              <Button variant="outline">
                View All Dishes <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary font-semibold">Categories</span>
            <h2 className="text-4xl font-bold text-gray-800 mt-2">Explore Our Menu</h2>
            <p className="text-gray-600 mt-4 max-w-xl mx-auto">
              From authentic Desi cuisine to fast food classics and Chinese delights
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
                <div className="relative p-12 flex flex-col items-center justify-center text-center h-full min-h-[280px]">
                  <span className="text-6xl mb-4">{category.icon}</span>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{category.name}</h3>
                  <p className="text-gray-600 mb-4">
                    {category.name === 'Desi Food' && 'Authentic Pakistani/Indian cuisine with rich flavors'}
                    {category.name === 'Fast Food' && 'Quick bites and classic favorites'}
                    {category.name === 'Chinese' && 'Traditional Chinese dishes with a twist'}
                  </p>
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-2 text-primary font-semibold group-hover:text-primary-dark transition-colors"
                  >
                    Explore <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary font-semibold">Featured</span>
            <h2 className="text-4xl font-bold text-gray-800 mt-2">Popular Items</h2>
            <p className="text-gray-600 mt-4 max-w-xl mx-auto">
              Handpicked selection of our finest dishes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <FoodCard item={item} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-4">About FoodWagon</h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              We are passionate about delivering the finest food experience. 
              From farm-fresh ingredients to expert chefs, everything we do is about making your meal special.
            </p>
            <Link href="/about">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                Read Our Story
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary font-semibold">Testimonials</span>
            <h2 className="text-4xl font-bold text-gray-800 mt-2">What Our Customers Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-accent fill-accent" size={20} />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">"{testimonial.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <SafeImage
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />

                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <span className="text-sm text-gray-500">Happy Customer</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] bg-repeat" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Taste the Best?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-xl mx-auto">
              Order now and get exclusive discounts on your first order!
            </p>
            <Link href="/menu">
              <Button size="lg" className="text-lg px-10">
                Order Now <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
