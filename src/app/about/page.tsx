'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Check, Leaf, Shield, Clock, Zap, Recycle, Droplets, Calendar, Smartphone } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const AboutPage = () => {
  const coreValues = [
    {
      icon: <Leaf className="w-6 h-6 text-emerald-500" />,
      title: "Sustainability",
      description: "We're committed to environmental responsibility in every aspect of our service.",
      color: "from-emerald-400 to-teal-400"
    },
    {
      icon: <Zap className="w-6 h-6 text-emerald-500" />,
      title: "Efficiency",
      description: "Quick, reliable service that fits your schedule without disrupting your day.",
      color: "from-amber-400 to-orange-400"
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-500" />,
      title: "Trust",
      description: "Consistent, high-quality service you can rely on, every time.",
      color: "from-blue-400 to-indigo-500"
    },
    {
      icon: <Clock className="w-6 h-6 text-emerald-500" />,
      title: "Punctuality",
      description: "We value your time as much as you do.",
      color: "from-purple-400 to-fuchsia-500"
    }
  ];

  const whyChooseUs = [
    "First local brand in Bloemfontein with a focus on eco-hygiene.",
    "High-quality service for households and complexes alike.",
    "Reliable scheduling and WhatsApp reminders.",
    "Peace of mind — we handle the dirty work, you enjoy clean bins."
  ];

  const stats = [
    { value: "1000+", label: "Happy Customers" },
    { value: "99.9%", label: "Satisfaction Rate" },
    { value: "24/7", label: "Customer Support" },
    { value: "Eco", label: "Friendly" }
  ];

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };

  return (
    <div className="bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-emerald-900/30">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=2942&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-900/40 border border-emerald-700/50 text-emerald-300 text-sm font-medium mb-6">
              Our Story
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-200">
                Redefining Clean,<br />One Bin at a Time
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
              Sustain+ was born from a simple idea: what if keeping our communities clean didn't have to come at the expense of our planet? 
              Today, we're proud to be Bloemfontein's leading eco-friendly bin cleaning service.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 mt-12">
              <Link href="/pricing">
                <Button 
                  size="lg"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white py-5 px-8 text-base font-medium rounded-full transition-all duration-300 transform hover:scale-[1.02] flex items-center gap-2"
                >
                  View Pricing
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-gray-600 text-gray-200 hover:bg-gray-800/40 hover:border-gray-500 py-5 px-8 text-base font-medium rounded-full transition-all duration-300"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-900/30">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 p-8 md:p-10 rounded-2xl backdrop-blur-sm border border-gray-800/50"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-900/30 flex items-center justify-center mb-6">
                <Leaf className="w-6 h-6 text-emerald-400" />
              </div>
              <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-200">
                Our Mission
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                To provide convenient, eco-friendly bin cleaning services that enhance community hygiene while reducing environmental impact through sustainable practices and innovative solutions.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 p-8 md:p-10 rounded-2xl backdrop-blur-sm border border-gray-800/50"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-900/30 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-emerald-400" />
              </div>
              <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-200">
                Our Vision
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                To become the leading provider of sustainable hygiene solutions, setting new standards in environmental responsibility, customer satisfaction, and community impact across South Africa.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-950">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-4xl mx-auto text-center mb-20"
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-900/30 border border-emerald-800/50 text-emerald-400 text-sm font-medium mb-6">
              What We Stand For
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-200">
                Our Core Values
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              The principles that guide every decision we make and every service we provide.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {coreValues.map((value, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-gray-900/50 to-gray-900/20 p-8 backdrop-blur-sm border border-gray-800/50 hover:border-emerald-500/20 transition-all duration-500 h-full"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${value.color}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative z-10 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-emerald-900/30 flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 transition-colors duration-300">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-white">{value.title}</h3>
                  <p className="text-gray-400 leading-relaxed flex-grow">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-950">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-900/30 border border-emerald-800/50 text-emerald-400 text-sm font-medium mb-6">
                The Sustain+ Difference
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-200">
                  Why Choose Us
                </span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Experience the difference that comes with professional, eco-conscious bin cleaning.
              </p>
            </motion.div>
            
            <div className="space-y-8">
              {whyChooseUs.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-start p-6 bg-gray-900/50 rounded-xl border border-gray-800/50 hover:border-emerald-500/20 transition-all duration-300 group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-900/30 flex items-center justify-center mr-4 mt-0.5 group-hover:bg-emerald-500/20 transition-colors duration-300">
                    <Check className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-lg text-gray-100">{item}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-900/50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-200 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-gray-950 to-black">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-emerald-900/30 border border-emerald-800/50 text-emerald-400 text-sm font-medium mb-6"
            >
              Join the Movement
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-bold mb-6"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-200">
                Ready to Experience the Sustain+ Difference?
              </span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
            >
              Join thousands of satisfied customers who trust us with their bin cleaning needs.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link href="/pricing" className="w-full sm:w-auto">
                <Button 
                  size="lg"
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white py-5 px-8 text-base font-medium rounded-full transition-all duration-300 transform hover:scale-[1.02]"
                >
                  View Pricing
                </Button>
              </Link>
              <Link href="/contact" className="w-full sm:w-auto">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="w-full sm:w-auto border-gray-600 text-gray-200 hover:bg-gray-800/40 hover:border-gray-500 py-5 px-8 text-base font-medium rounded-full transition-all duration-300"
                >
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
