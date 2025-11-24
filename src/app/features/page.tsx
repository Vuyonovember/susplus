'use client';

import { CheckCircle, Leaf, Shield, Sparkles, Droplets, Recycle, Calendar, Clock, Smartphone, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const features = [
  {
    title: 'Eco-Conscious Cleaning',
    description: 'We use biodegradable detergents, water-efficient systems, and eco-safe disinfectants that break down safely, protecting your environment and community.',
    icon: <Leaf className="h-6 w-6 text-emerald-400" />,
  },
  {
    title: 'Deep Clean Technology',
    description: 'Professional high-pressure wash system that thoroughly cleans every bin, removing 99.9% of bacteria and eliminating odors at the source.',
    icon: <Droplets className="h-6 w-6 text-emerald-400" />,
  },
  {
    title: 'Hygiene First',
    description: 'Hospital-grade disinfection process that eliminates harmful pathogens, ensuring your bins are not just clean but hygienically safe.',
    icon: <Shield className="h-6 w-6 text-emerald-400" />,
  },
  {
    title: 'Flexible Scheduling',
    description: 'Choose from once-off, bi-weekly, or weekly cleaning that automatically syncs with your municipal waste collection schedule.',
    icon: <Calendar className="h-6 w-6 text-emerald-400" />,
  },
  {
    title: 'Quick & Efficient',
    description: 'Our professional team provides fast, efficient service that fits your schedule, with minimal disruption to your daily routine.',
    icon: <Clock className="h-6 w-6 text-emerald-400" />,
  },
  {
    title: 'Digital Tracking',
    description: 'Receive service confirmations and reminders via WhatsApp, with access to your cleaning history and upcoming appointments.',
    icon: <Smartphone className="h-6 w-6 text-emerald-400" />,
  },
];

const benefits = [
  'No more bad smells',
  'Reduced pest activity',
  'Healthier home environment',
  'Cleaner neighborhood',
  'Peace of mind',
  'Safer for kids & pets',
  'Community hygiene standards',
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-900/30 border border-emerald-800/50 text-emerald-400 text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Why Choose Sustain+
          </motion.div>
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Clean bins. Cleaner communities.<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-200">Healthier living.</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Bin hygiene isn't a luxury — it's a foundational layer of household and community health. 
            Sustain+ makes it effortless.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-12 rounded-full text-base font-medium transition-colors">
              <Link href="/contact">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild className="border-gray-700 text-white hover:bg-gray-800/50 px-8 h-12 rounded-full text-base font-medium transition-colors">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-emerald-500/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-900/30 border border-emerald-800/50 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">The Sustain+ Difference</h2>
            <p className="text-xl text-gray-400">
              Experience the peace of mind that comes with truly clean, hygienic bins
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-start space-x-3 p-4 bg-gray-900/50 rounded-xl border border-gray-800/50"
              >
                <CheckCircle className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-200">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to experience the difference?</h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Sustain+ for their bin cleaning needs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-12 rounded-full text-base font-medium transition-colors">
                <Link href="/contact">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild className="border-gray-700 text-white hover:bg-gray-800/50 px-8 h-12 rounded-full text-base font-medium transition-colors">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
