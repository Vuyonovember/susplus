'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Mail, Phone, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    complex: '',
    address: '',
    bins: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitted(true);
      setIsSubmitting(false);
    }, 1500);
  };

  const serviceAreas = [
    "Langenhoven Park",
    "Universitas",
    "Willows",
    "Bayswater",
    "Dan Pienaar",
    "Pellissier",
    "Fichardt Park",
    "Fauna",
    "Uitsig",
    "Hospitaalpark"
  ];

  return (
    <div className="space-y-16 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto px-4">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
          Get in Touch with Sustain+
        </h1>
        <p className="text-xl text-muted-foreground">
          Questions, quotes, or booking requests — we're here to help.
        </p>
      </section>

      <div className="container px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-12">
        {/* Contact Form */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Send Us a Message</CardTitle>
              <p className="text-muted-foreground">
                Fill out the form below and we'll get back to you as quickly as possible.
              </p>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground mb-6">
                    Thanks for contacting Sustain+! We'll respond within 24 hours.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your full name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="complex" className="text-sm font-medium">
                        Complex / Estate Name
                      </label>
                      <Input
                        id="complex"
                        name="complex"
                        type="text"
                        placeholder="Optional if applicable"
                        value={formData.complex}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="address" className="text-sm font-medium">
                        Address <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="address"
                        name="address"
                        type="text"
                        placeholder="Street, suburb, city"
                        required
                        value={formData.address}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="bins" className="text-sm font-medium">
                        Number of Bins <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="bins"
                        name="bins"
                        type="number"
                        placeholder="Approximate number of bins"
                        required
                        min="1"
                        value={formData.bins}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="How can we help you?"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Request'}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* WhatsApp Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-green-100 p-2 rounded-full">
                  <Phone className="h-5 w-5 text-green-600" />
                </span>
                <span>Chat on WhatsApp</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Instant response and easier for quick quotes or questions.
              </p>
              <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                <a href="https://wa.me/your-number" target="_blank" rel="noopener noreferrer">
                  Message Us on WhatsApp
                </a>
              </Button>
              <p className="text-xs text-muted-foreground mt-2">
                Click to start a conversation directly from your phone or desktop.
              </p>
            </CardContent>
          </Card>
          
          {/* Service Areas */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-blue-100 p-2 rounded-full">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </span>
                <span>We Service These Areas</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {serviceAreas.map((area, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="h-4 w-4 text-green-500 mr-2" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          {/* Response Time */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="bg-purple-100 p-2 rounded-full">
                  <Clock className="h-5 w-5 text-purple-600" />
                </span>
                <span>We Respond Fast</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start">
                <div className="bg-blue-100 p-1 rounded-full mr-3 mt-0.5">
                  <Clock className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium">Form Submissions</h4>
                  <p className="text-sm text-muted-foreground">
                    Answered within 24 hours
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-green-100 p-1 rounded-full mr-3 mt-0.5">
                  <Phone className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium">WhatsApp Messages</h4>
                  <p className="text-sm text-muted-foreground">
                    Usually replied within 1-2 hours
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-purple-100 p-1 rounded-full mr-3 mt-0.5">
                  <Check className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium">Urgent Requests</h4>
                  <p className="text-sm text-muted-foreground">
                    Emergency services accommodated when possible
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
