'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/SectionHeading'
import SafeImage from '@/components/SafeImage'
import Button from '@/components/Button'
import Link from 'next/link'
import { ShieldCheck, Zap, Heart, Award, Users, Globe, ArrowRight } from 'lucide-react'

const stats = [
  { label: 'Years of Experience', value: '10+', icon: Award },
  { label: 'Happy Customers', value: '500k+', icon: Users },
  { label: 'Partner Restaurants', value: '1000+', icon: Globe },
]

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Our Story & Vision"
          subtitle="About Foody"
          centered
          className="mb-16"
        />

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-premium-lg border border-border"
          >
            <SafeImage
              src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=800&h=1000&fit=crop"
              alt="People enjoying a premium dining experience together"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-primary/20 backdrop-blur-md border border-primary/30 p-6 rounded-2xl">
                 <p className="text-white font-medium italic">"Food is not just eating, it's an experience that brings people together."</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
              Revolutionizing the way you <span className="text-primary">experience food.</span>
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed">
              Founded in 2016, Foody has grown from a small local delivery service to a premium platform connecting millions of food lovers with the finest restaurants in the country.
            </p>
            <p className="text-text-secondary text-lg leading-relaxed">
              Our mission is simple: to deliver high-quality, delicious meals with unmatched speed and reliability. We believe that everyone deserves a premium dining experience, no matter where they are.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-secondary border border-border p-6 rounded-2xl text-center">
                  <stat.icon className="mx-auto text-primary mb-3" size={24} />
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-[10px] uppercase font-bold text-text-muted tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="py-24 border-y border-border mb-24">
          <SectionHeading
            title="What We Stand For"
            subtitle="Our Core Values"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border border-primary/20">
                <ShieldCheck className="text-primary" size={40} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Uncompromising Quality</h3>
              <p className="text-text-secondary leading-relaxed">
                We partner only with the best, ensuring every meal meets our high standards of taste and hygiene.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-accent/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border border-accent/20">
                <Zap className="text-accent" size={40} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Lightning Fast</h3>
              <p className="text-text-secondary leading-relaxed">
                Time is of the essence. Our advanced logistics network ensures your food arrives hot and fresh.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-red-500/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border border-red-500/20">
                <Heart className="text-red-500" size={40} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Customer First</h3>
              <p className="text-text-secondary leading-relaxed">
                Your satisfaction is our priority. Our 24/7 support team is always here to help you.
              </p>
            </div>
          </div>
        </div>

        {/* Featured Deal Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-secondary to-surface border border-border p-8 md:p-16"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full -z-10" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square lg:aspect-video rounded-3xl overflow-hidden shadow-orange-glow border border-primary/20">
              <SafeImage
                src="/images/chicken-biryani.jpg"
                alt="Chicken Biryani Deal"
                fill
                className="object-cover"
              />
              <div className="absolute top-6 left-6 bg-primary text-secondary px-6 py-2 rounded-full font-black text-sm uppercase tracking-widest">
                Best Seller Deal
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
                Get <span className="text-primary">20% OFF</span> on our Signature Chicken Biryani!
              </h2>
              <p className="text-text-secondary text-lg mb-8 leading-relaxed">
                Experience the authentic taste of Karachi with our aromatic Chicken Biryani. Limited time offer for our premium members.
              </p>
              <div className="flex items-center space-x-4 mb-10">
                <span className="text-4xl font-black text-white">Rs. 280</span>
                <span className="text-xl text-text-muted line-through font-bold">Rs. 350</span>
              </div>
              <Link href="/menu">
                <Button className="px-10 py-4 text-lg">
                  Order Now <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Team Section Placeholder */}
        <section className="text-center">
           <SectionHeading
             title="Meet Our Experts"
             subtitle="The Team"
             centered
           />
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { name: 'Ahmed Khan', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face' },
                { name: 'Sara Ali', role: 'Head of Operations', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face' },
                { name: 'Bilal Sheikh', role: 'Master Chef', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face' },
                { name: 'Zoya Hassan', role: 'Customer Experience', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face' }
              ].map((member, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-4"
                >
                  <div className="aspect-square bg-secondary rounded-[2rem] border border-border overflow-hidden relative group">
                    <SafeImage
                      src={member.img}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{member.name}</h4>
                    <p className="text-xs font-bold text-primary uppercase tracking-widest">{member.role}</p>
                  </div>
                </motion.div>
              ))}
           </div>
        </section>
      </div>
    </div>
  )
}
