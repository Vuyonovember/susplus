'use client';

import { ArrowRight, Check, Leaf, Shield, Sparkles, Droplets, Recycle, Calendar, Clock, Smartphone, ChevronRight, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

export default function Home() {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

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

  const features = [
    {
      icon: <Recycle className="w-6 h-6 text-emerald-500" />,
      title: 'Eco-Conscious',
      description: 'Biodegradable detergents and water-saving technology that cares for the planet.'
    },
    {
      icon: <Droplets className="w-6 h-6 text-emerald-500" />,
      title: 'Deep Clean',
      description: 'High-pressure wash with eco-safe disinfectant for spotless results.'
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-500" />,
      title: 'Hygiene First',
      description: 'Hospital-grade disinfection that eliminates 99.9% of bacteria and odors.'
    },
    {
      icon: <Calendar className="w-6 h-6 text-emerald-500" />,
      title: 'Flexible Scheduling',
      description: 'Regular service plans or one-time cleans to fit your needs.'
    },
    {
      icon: <Clock className="w-6 h-6 text-emerald-500" />,
      title: 'Quick Service',
      description: 'Efficient cleaning that fits your schedule, with minimal disruption.'
    },
    {
      icon: <Smartphone className="w-6 h-6 text-emerald-500" />,
      title: 'Digital Tracking',
      description: 'Service history and notifications at your fingertips.'
    }
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      price: 'R70',
      period: 'one-time clean',
      features: [
        'High-pressure wash',
        'Eco-safe disinfectant',
        'Odor neutralization',
        'Lid, rim & handle scrub',
        'Final rinse + antibacterial mist'
      ],
      cta: 'Book Now',
      popular: false
    },
    {
      name: 'Essentials',
      price: 'R120',
      period: 'per month',
      features: [
        '2x monthly cleaning',
        'Priority scheduling',
        'Digital service log',
        'Before/after photos',
        'Eco-friendly products'
      ],
      cta: 'Get Started',
      popular: true
    },
    {
      name: 'Complete',
      price: 'R200',
      period: 'per month',
      features: [
        'Weekly cleaning',
        'Premium disinfection',
        '24/7 Support',
        'Flexible scheduling',
        'Priority service'
      ],
      cta: 'Go Premium',
      popular: false
    }
  ];

  const testimonials = [
    {
      quote: "Sustain+ transformed our complex. The bins have never been cleaner, and the service is incredibly reliable. Our residents love it!",
      author: "Sarah M.",
      role: "Resident, Cape Town",
      rating: 5
    },
    {
      quote: "The eco-friendly approach is what sold us. Amazing service that aligns with our sustainability goals. Highly recommended!",
      author: "Theo K.",
      role: "Property Manager, Johannesburg",
      rating: 5
    },
    {
      quote: "Noticeable difference in cleanliness and odor control. The team is professional and punctual every time.",
      author: "Lerato N.",
      role: "Homeowner, Durban",
      rating: 5
    }
  ];

  return (
    <div className="bg-gray-950 text-white">

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-emerald-900/30">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=2942&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        </div>
        
        <div className="relative z-10 w-full px-4 sm:px-5 h-full flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full max-w-md mx-auto text-center py-12 sm:py-16 px-4"
          >
            <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-emerald-900/40 border border-emerald-700/50 text-emerald-300 text-xs font-medium mb-6 sm:mb-8">
              <Sparkles className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
              <span>Now serving Bloemfontein</span>
            </div>
            
            <h1 className="text-[2.5rem] leading-tight sm:text-5xl md:text-6xl font-bold mb-5 sm:mb-7 px-2">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-200">
                Cleaner Bins,
                <br className="sm:hidden" /> Healthier 
                <br className="hidden sm:inline" />Communities
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-gray-300/90 mb-8 sm:mb-10 leading-relaxed px-2 sm:px-4">
              Professional bin cleaning service that combines eco-friendly practices with hospital-grade disinfection.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-[300px] sm:max-w-sm mx-auto">
              <Link href="/contact" className="w-full">
                <Button 
                  size="lg"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-5 sm:py-6 text-base font-medium rounded-full transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  Get Started
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 flex-shrink-0" />
                </Button>
              </Link>
              <Link href="#how-it-works" className="w-full">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="w-full border-gray-600 text-gray-200 hover:bg-gray-800/40 hover:border-gray-500 py-5 sm:py-6 text-base font-medium rounded-full transition-all"
                >
                  Learn More
                </Button>
              </Link>
            </div>
            
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-400 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center">
                <div className="flex -space-x-2 mb-2 sm:mb-0 sm:mr-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-emerald-600 border-2 border-gray-900"></div>
                  ))}
                </div>
                <span className="text-center sm:text-left">Trusted by 1000+ homes & businesses</span>
              </div>
              <div className="h-px w-16 sm:h-4 sm:w-px bg-gray-800 my-2 sm:my-0"></div>
              <div className="flex flex-col sm:flex-row items-center">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-900/50 text-emerald-400 mb-2 sm:mb-0 sm:mr-3">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-center sm:text-left">Eco-friendly & sustainable</span>
              </div>
            </div>
          </motion.div>
        </div>
        
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-20 md:py-24 bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 md:px-8">
          <motion.div 
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={container}
            className="max-w-4xl mx-auto text-center mb-12 sm:mb-16 md:mb-20 px-4"
          >
            <motion.div 
              variants={item} 
              className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-emerald-900/30 border border-emerald-800/50 text-emerald-400 text-sm font-medium mb-4 sm:mb-6 mx-auto"
            >
              <Sparkles className="w-4 h-4 mr-2 flex-shrink-0" />
              Why Choose Sustain+
            </motion.div>
            <motion.h2 
              variants={item} 
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-center"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-200">
                Built for the Future
              </span>
            </motion.h2>
            <motion.p 
              variants={item} 
              className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4 text-center"
            >
              We combine cutting-edge technology with sustainable practices to deliver exceptional results.
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto px-4 sm:px-2">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                variants={item}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-gray-900/50 to-gray-900/20 p-6 sm:p-7 md:p-8 backdrop-blur-sm border border-gray-800/50 hover:border-emerald-500/20 transition-all duration-300 active:scale-[0.98] text-center sm:text-left"
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 h-full flex flex-col">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-900/30 flex items-center justify-center mb-5 sm:mb-6 mx-auto sm:mx-0">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2.5 sm:mb-3 text-white text-center"> {feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm sm:text-base mb-4 sm:mb-6 text-center">
                    {feature.description}
                  </p>
                  <div className="mt-auto">
                    <Link 
                      href="/features" 
                      className="inline-flex items-center justify-center sm:justify-start text-sm sm:text-base text-emerald-400 font-medium hover:text-emerald-300 transition-colors group/learn mx-auto sm:mx-0"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/learn:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-gray-950 to-gray-900 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-1/2 -top-1/2 w-full h-[200%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-900/5 to-transparent opacity-30 -rotate-45"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-12 sm:mb-16 md:mb-20"
          >
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-emerald-900/30 border border-emerald-800/50 text-emerald-400 text-sm font-medium mb-4 sm:mb-6 mx-auto">
              Simple, Transparent Pricing
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-200">
                Fair Pricing for Everyone
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4 text-center">
              Choose the plan that fits your needs. No hidden fees, cancel anytime.
            </p>
          </motion.div>
          
          <div className="flex flex-col items-center lg:flex-row justify-center gap-6 sm:gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`relative w-full max-w-sm sm:max-w-md ${plan.popular ? 'lg:mt-6 z-10' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-[11px] sm:text-xs font-semibold px-3 py-1 sm:px-4 sm:py-1.5 rounded-full whitespace-nowrap z-20">
                    MOST POPULAR
                  </div>
                )}
                <div className={`h-full flex flex-col rounded-3xl overflow-hidden border backdrop-blur-sm transition-all duration-300 ${
                  plan.popular 
                    ? 'border-emerald-500/30 bg-gradient-to-b from-emerald-950/40 to-gray-900/70 shadow-2xl shadow-emerald-500/10' 
                    : 'border-gray-800/50 bg-gray-900/40 hover:border-gray-700/50 hover:shadow-lg hover:shadow-emerald-500/5'
                }`}>
                  <div className="p-6 sm:p-8 pb-6">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-6 gap-4">
                      <div className="text-center sm:text-left">
                        <h3 className="text-2xl font-bold text-white text-center">{plan.name}</h3>
                        <p className="text-gray-400 text-sm mt-1">Perfect for {plan.name.toLowerCase()} users</p>
                      </div>
                      <div className="text-center sm:text-right mt-4 sm:mt-0">
                        <div className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                          {plan.price}
                        </div>
                        <span className="text-sm text-gray-400">per {plan.period.includes('month') ? 'month' : 'clean'}</span>
                      </div>
                    </div>
                    
                    <ul className="space-y-3 sm:space-y-3.5 mb-6 sm:mb-8 text-left">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start justify-center sm:justify-start">
                          <CheckCircle className="w-5 h-5 text-emerald-400 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300 text-sm sm:text-base">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="px-6 sm:px-8 pb-8 pt-2 mt-auto">
                    <Link href="/contact" className="block w-full">
                      <Button 
                        size="lg"
                        className={`w-full sm:w-auto py-5 sm:py-6 text-base font-medium rounded-xl transition-all duration-300 ${
                          plan.popular 
                            ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30' 
                            : 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        {plan.cta}
                        {plan.popular && <ArrowRight className="ml-2 h-5 w-5" />}
                      </Button>
                    </Link>
                    
                    {plan.popular && (
                      <p className="text-xs text-center text-gray-400 mt-3 px-4">
                        Most popular choice for homeowners
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-gray-800/50"
          >
            <div className="max-w-3xl mx-auto text-center px-4">
              <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-center">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                  Need something custom?
                </span>
              </h3>
              <p className="text-gray-400 mb-6 text-sm sm:text-base px-4 text-center">
                We offer tailored solutions for businesses, complexes, and special requirements.
              </p>
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto border-gray-700 text-white hover:bg-gray-800/50 hover:border-gray-600 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-medium rounded-full transition-all duration-300 flex items-center mx-auto group"
                asChild
              >
                <Link href="/contact">
                  Contact our team
                  <ChevronRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
