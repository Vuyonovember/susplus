import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Check, Shield, Calendar, Clock, SprayCan, Bug, Droplets } from 'lucide-react';
import Link from 'next/link';

const ComplexesPage = () => {
  const howItWorks = [
    {
      step: 1,
      title: "Schedule",
      description: "Contact us with your estate details — number of bins, collection days, and preferred timing."
    },
    {
      step: 2,
      title: "We Clean",
      description: "Our team cleans all bins on your route efficiently using high-pressure, eco-friendly methods."
    },
    {
      step: 3,
      title: "Report & Relax",
      description: "Digital proof of service and end-of-month reporting for trustees keeps everyone informed."
    }
  ];

  const pricingPlans = [
    {
      name: "Once-Off Clean",
      price: "R70",
      period: "/bin",
      features: [
        "Perfect for first-time clean or missed collection",
        "Photo proof on request"
      ]
    },
    {
      name: "Bi-Monthly Clean",
      price: "R120",
      period: "/month per bin",
      featured: true,
      features: [
        "2 cleans/month",
        "Consistent hygiene",
        "Eco-friendly disinfectant included"
      ]
    },
    {
      name: "Weekly Clean",
      price: "R200",
      period: "/month per bin",
      features: [
        "4 cleans/month",
        "Always-clean bin guarantee",
        "Priority scheduling"
      ]
    }
  ];

  const benefits = [
    "Bulk scheduling for 20–200+ bins",
    "Single point of contact for caretakers and trustees",
    "Reduced operational overhead and admin",
    "End-of-month digital service reports",
    "WhatsApp notifications for residents before cleaning",
    "Seasonal pest deterrent sprays available as add-on",
    "On-site cleaning hours scheduled to minimize disruption"
  ];

  const addOns = [
    {
      icon: <SprayCan className="h-6 w-6 text-primary" />,
      title: "Trash Area Disinfectant Spray",
      description: "Sanitizes communal refuse areas to reduce germs, odor, and insects."
    },
    {
      icon: <Bug className="h-6 w-6 text-primary" />,
      title: "Pest Deterrent Treatment",
      description: "Flies, maggots, and roaches kept at bay during peak seasons."
    },
    {
      icon: <Droplets className="h-6 w-6 text-primary" />,
      title: "Pressure Wash Add-On",
      description: "Quick clean of driveways or pathways surrounding bin areas."
    }
  ];

  const getStartedSteps = [
    {
      step: 1,
      title: "Contact Us",
      description: "Fill out the request form with bin count, collection schedule, and contact info."
    },
    {
      step: 2,
      title: "Receive Assessment",
      description: "We'll provide a custom route plan, pricing, and timeline for your estate."
    },
    {
      step: 3,
      title: "Start Service",
      description: "Once approved, we schedule your first bulk clean and send reminders to residents."
    }
  ];


  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl mb-6">
              Complex & Estate Bin Cleaning
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Effortless hygiene solutions for 20–200+ bins. Keep residents happy and trustees stress-free.
            </p>
            <Button asChild size="lg" className="px-8">
              <Link href="/contact">
                Request a Free Estate Assessment
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Simple, Bulk Cleaning in 3 Steps</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((step) => (
              <div key={step.step} className="flex flex-col items-center text-center p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary text-lg font-bold mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-muted/30 py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Pricing per Bin</h2>
            <p className="text-muted-foreground">Same as residential, optimized for volume.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <Card key={plan.name} className={`flex flex-col ${plan.featured ? 'border-primary ring-2 ring-primary' : ''}`}>
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="h-5 w-5 flex-shrink-0 text-primary mt-0.5 mr-2" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full" size="lg">
                    <Link href="/contact">
                      {plan.featured ? 'Get Started' : 'Book Now'}
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Estates Choose Sustain+</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start">
                <Check className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-Ons */}
      <section className="bg-muted/30 py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Enhance Your Estate Service</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {addOns.map((addOn, index) => (
              <Card key={index} className="text-center p-6">
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-primary/10">
                  {addOn.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{addOn.title}</h3>
                <p className="text-muted-foreground">{addOn.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Get Started */}
      <section className="bg-primary/5 py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Get Your Estate on the Sustain+ Route</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {getStartedSteps.map((step) => (
                <div key={step.step} className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary text-lg font-bold mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
            <Button asChild size="lg" className="px-8">
              <Link href="/contact">
                Request a Quote Today
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ComplexesPage;
