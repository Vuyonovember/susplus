import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Shield, Zap, Users, Plus } from 'lucide-react';
import Link from 'next/link';

const PricingPage = () => {
  const residentialPlans = [
    {
      name: "Once-Off Clean",
      price: "R70",
      period: "/bin",
      description: "Perfect for first-time clean or overdue bins.",
      bestFor: ["First-time customers", "After holidays or missed collections", "Bins with odor, flies, or maggots"],
      features: ["Full deep clean", "Disinfection & deodorization", "Photo proof on request"],
      featured: false
    },
    {
      name: "Bi-Monthly Clean",
      price: "R120",
      period: "/month per bin",
      description: "Two scheduled cleans per month to maintain hygiene consistently.",
      bestFor: ["Small households", "Light waste producers", "Those who want consistency at low cost"],
      features: ["2 scheduled cleans monthly", "Automatic reminders and service", "Eco-friendly disinfectant included"],
      featured: true
    },
    {
      name: "Weekly Clean",
      price: "R200",
      period: "/month per bin",
      description: "Premium hygiene plan for a zero-smell, zero-problem experience.",
      bestFor: ["Medium to large households", "Homes with babies or pets", "High waste producers"],
      features: ["4 cleans per month", "Always-clean bin guarantee", "Priority scheduling", "Best long-term value"],
      featured: false
    }
  ];

  const complexPlans = [
    { name: "Once-Off Clean", price: "R70", period: "/bin" },
    { name: "Bi-Monthly Clean", price: "R120", period: "/month per bin" },
    { name: "Weekly Clean", price: "R200", period: "/month per bin" }
  ];

  const complexBenefits = [
    "Bulk scheduling (clean entire blocks at once)",
    "Lower operational costs per bin",
    "End-of-month servicing report",
    "WhatsApp route notifications",
    "On-site cleaning hours to avoid disruption",
    "Seasonal pest deterrent spray add-on"
  ];

  const addOns = [
    {
      name: "Trash Area Disinfectant Spray",
      description: "Sanitizes the entire refuse area to reduce germs and odour."
    },
    {
      name: "Pest Deterrent Treatment",
      description: "Keeps flies, maggots, and roaches away during peak seasons."
    },
    {
      name: "Pressure Wash Add-On",
      description: "Quick clean of the concrete surrounding bin areas."
    }
  ];

  const whyChooseUs = [
    "Affordable for everyday households",
    "Fits easily into a monthly budget",
    "Incentivizes consistent hygiene",
    "Gives complexes minimal admin while maintaining clean, safe waste areas"
  ];

  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
          Simple, Transparent Pricing
        </h1>
        <p className="text-xl text-muted-foreground">
          Premium hygiene services designed for households, complexes, and managed communities. Choose a plan that suits your needs and enjoy effortless, eco-friendly bin cleaning.
        </p>
      </section>

      {/* Residential Plans */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">Residential Plans</h2>
          <p className="text-muted-foreground">Keep your household bins clean and odor-free with our simple subscription plans.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          {residentialPlans.map((plan, index) => (
            <Card key={index} className={`flex flex-col ${plan.featured ? 'border-primary ring-2 ring-primary' : ''}`}>
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="mt-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-muted-foreground">{plan.description}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Best for:</h4>
                    <ul className="space-y-2">
                      {plan.bestFor.map((item, i) => (
                        <li key={i} className="flex items-start">
                          <Check className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Includes:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, i) => (
                        <li key={`feature-${i}`} className="flex items-start">
                          <Check className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" size="lg">
                  <Link href="/contact">
                    {plan.featured ? 'Get Started' : 'Select Plan'}
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Complex & Estate Plans */}
      <section className="bg-muted/30 py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Complexes & Estates</h2>
            <p className="text-muted-foreground">
              Same pricing per bin, optimized for larger volumes. We handle 20–200+ bins efficiently with one point of contact and digital reporting.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
            {complexPlans.map((plan, index) => (
              <Card key={index} className="text-center p-6">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold mb-4">
                  {plan.price}<span className="text-lg font-normal text-muted-foreground">{plan.period}</span>
                </div>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/contact">
                    Request Quote
                  </Link>
                </Button>
              </Card>
            ))}
          </div>
          
          <div className="max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold text-center mb-6">Benefits for Complexes</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {complexBenefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button size="lg" asChild>
                <Link href="/complexes">
                  Learn More About Complex Solutions
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Add-Ons */}
      <section id="addons" className="py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-2">Optional Add-Ons</h2>
            <p className="text-muted-foreground">Enhance your bin cleaning with additional hygiene and maintenance services.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {addOns.map((addOn, index) => (
              <Card key={index} className="text-center p-6">
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-primary/10">
                  <Plus className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{addOn.name}</h3>
                <p className="text-muted-foreground">{addOn.description}</p>
                <Button variant="outline" size="lg">
                  Contact our team
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-primary/5 py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Why Choose Sustain+ Pricing</h2>
            <div className="grid md:grid-cols-2 gap-6 text-left mb-10">
              {whyChooseUs.map((point, index) => (
                <div key={index} className="flex items-start">
                  <Check className="h-6 w-6 text-primary mt-0.5 mr-3 flex-shrink-0" />
                  <span className="text-lg">{point}</span>
                </div>
              ))}
            </div>
            <Button size="lg" className="px-8">
              Get Started Today
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
