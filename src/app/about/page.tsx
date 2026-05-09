'use client'

import { motion } from 'framer-motion'
import SafeImage from '@/components/SafeImage'
import { Award, Clock, Heart, Shield, Star, Truck } from 'lucide-react'


export default function AboutPage() {
  const features = [
    {
      icon: Shield,
      title: 'Quality First',
      description: 'We source only the freshest ingredients from trusted suppliers.',
    },
    {
      icon: Heart,
      title: 'Passion for Food',
      description: 'Every dish is prepared with love and attention to detail.',
    },
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Hot and fresh food delivered to your doorstep in record time.',
    },
    {
      icon: Award,
      title: 'Expert Chefs',
      description: 'Our experienced chefs bring authentic flavors to your table.',
    },
  ]

  return (
    <main className="min-h-screen pt-24 pb-20">
      <section className="relative py-20 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?w=1920&h=600&fit=crop"
            alt="Chef preparing food"
            fill
            className="object-cover opacity-30"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-secondary font-semibold">About Us</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">
              Our Story
            </h1>
            <p className="text-gray-300 mt-6 max-w-2xl mx-auto text-lg">
              Discover the passion and dedication behind FoodWagon
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-secondary font-semibold">Our Beginning</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6">
                Bringing Delicious Food to Everyone
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Founded with a simple mission: to deliver restaurant-quality meals to your doorstep. 
                At FoodWagon, we believe great food should be accessible to everyone, anywhere, anytime.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                What started as a small kitchen has grown into a beloved food delivery service, 
                serving thousands of happy customers every day. Our commitment to quality, hygiene, 
                and customer satisfaction remains at the heart of everything we do.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <SafeImage
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop"
                alt="Delicious food spread"
                fill
                className="object-cover"
              />

            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary font-semibold">Why Choose Us</span>
            <h2 className="text-4xl font-bold text-gray-800 mt-2">
              The FoodWagon Difference
            </h2>
            <p className="text-gray-600 mt-4 max-w-xl mx-auto">
              We go above and beyond to ensure every meal is perfect
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <feature.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Our Mission & Vision
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
                <Star className="text-accent mx-auto mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-4">Our Mission</h3>
                <p className="text-white/90">
                  To deliver exceptional food experiences that bring joy to every customer, 
                  while supporting local communities and sustainable practices.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
                <Truck className="text-accent mx-auto mb-4" size={40} />
                <h3 className="text-xl font-bold text-white mb-4">Our Vision</h3>
                <p className="text-white/90">
                  To become the most trusted and loved food delivery service in the region, 
                  setting new standards for quality and service in the industry.
                </p>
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
            <h2 className="text-4xl font-bold text-gray-800">Our Values</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Quality', desc: 'Never compromising on the quality of our ingredients' },
              { title: 'Hygiene', desc: 'Maintaining the highest standards of cleanliness' },
              { title: 'Customer Focus', desc: 'Your satisfaction is our top priority' },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
              >
                <h3 className="text-2xl font-bold text-primary mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
