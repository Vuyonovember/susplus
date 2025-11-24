```yaml
theme:
  primary: '#00c853'  # Vibrant green
  dark: '#0a1929'     # Dark blue-black
  light: '#f5f7fa'    # Off-white
  accent: '#64ffda'   # Teal accent

layout:
  maxWidth: '1200px'
  padding: '0 2rem'
  margin: '0 auto'
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
```

# Sustain+

## The Future of Bin Hygiene

> **Cleaner bins. Healthier communities. Happier planet.**

```yaml
style: 
  background: 'linear-gradient(135deg, #0a1929 0%, #0a2e1d 100%)'
  color: '#ffffff'
  min-height: '100vh'
  display: 'flex'
  flex-direction: 'column'
  justify-content: 'center'
  padding: '6rem 2rem'
  text-align: 'center'
  position: 'relative'
  overflow: 'hidden'

cta_primary: 
  text: 'Get Started'
  url: '#pricing'
  style:
    background: '#00c853'
    color: '#fff'
    padding: '1rem 2rem'
    borderRadius: '50px'
    fontWeight: '600'
    textTransform: 'uppercase'
    letterSpacing: '1px'
    transition: 'all 0.3s ease'
    ':hover':
      transform: 'translateY(-2px)'
      boxShadow: '0 10px 20px rgba(0,200,83,0.3)'

cta_secondary:
  text: 'Watch Demo'
  url: '#demo'
  style:
    color: '#fff'
    padding: '1rem 2rem'
    border: '2px solid rgba(255,255,255,0.2)'
    borderRadius: '50px'
    marginLeft: '1rem'
    fontWeight: '500'
    transition: 'all 0.3s ease'
    ':hover':
      background: 'rgba(255,255,255,0.1)'
      transform: 'translateY(-2px)'
```

---

---

## Why Choose Sustain+?

```yaml
style:
  background: '#0a1929'
  color: '#ffffff'
  padding: '8rem 0'

title:
  text: 'The Smarter Way to Clean'
  style:
    fontSize: '3.5rem'
    fontWeight: '700'
    marginBottom: '1rem'
    background: 'linear-gradient(90deg, #00c853, #64ffda)'
    WebkitBackgroundClip: 'text'
    WebkitTextFillColor: 'transparent'
    display: 'inline-block'

subtitle:
  text: 'Innovative solutions for a cleaner tomorrow'
  style:
    fontSize: '1.25rem'
    color: 'rgba(255,255,255,0.8)'
    maxWidth: '700px'
    margin: '0 auto 4rem'

features:
  - 
    icon: "♻️"
    title: "Eco-Forward"
    description: "Biodegradable detergents and water-saving technology that cares for the planet."
    style:
      background: 'rgba(0,200,83,0.1)'
      padding: '2rem'
      borderRadius: '16px'
      transition: 'all 0.3s ease'
      ':hover':
        transform: 'translateY(-5px)'
        boxShadow: '0 10px 30px rgba(0,200,83,0.2)'
  - 
    icon: "⚡"
    title: "Lightning Fast"
    description: "Same-day service with real-time tracking and instant notifications."
    style:
      background: 'rgba(0,200,83,0.1)'
      padding: '2rem'
      borderRadius: '16px'
      transition: 'all 0.3s ease'
      ':hover':
        transform: 'translateY(-5px)'
        boxShadow: '0 10px 30px rgba(0,200,83,0.2)'
  - 
    icon: "👃"
    title: "Odor-Free Guarantee"
    description: "Advanced deodorization that lasts up to 30 days."
    style:
      background: 'rgba(0,200,83,0.1)'
      padding: '2rem'
      borderRadius: '16px'
      transition: 'all 0.3s ease'
      ':hover':
        transform: 'translateY(-5px)'
        boxShadow: '0 10px 30px rgba(0,200,83,0.2)'
  - 
    icon: "📱"
    title: "Smart Tracking"
    description: "Digital service logs and before/after photos in your pocket."
    style:
      background: 'rgba(0,200,83,0.1)'
      padding: '2rem'
      borderRadius: '16px'
      transition: 'all 0.3s ease'
      ':hover':
        transform: 'translateY(-5px)'
        boxShadow: '0 10px 30px rgba(0,200,83,0.2)'

featuresGrid:
  display: 'grid'
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))'
  gap: '2rem'
  padding: '0 2rem'
  maxWidth: '1200px'
  margin: '0 auto'
```

---

## Simple, Transparent Pricing

```yaml
style:
  background: '#0a1929'
  color: '#ffffff'
  padding: '8rem 2rem'
  position: 'relative'
  overflow: 'hidden'
  '::before':
    content: '""'
    position: 'absolute'
    top: '0'
    left: '0'
    right: '0'
    height: '2px'
    background: 'linear-gradient(90deg, transparent, #00c853, transparent)'

container:
  maxWidth: '1200px'
  margin: '0 auto'
  position: 'relative'
  zIndex: '1'

title:
  text: 'Simple, Transparent Pricing'
  style:
    fontSize: '2.5rem'
    fontWeight: '700'
    marginBottom: '1rem'
    textAlign: 'center'

subtitle:
  text: 'No hidden fees. Cancel anytime.'
  style:
    fontSize: '1.25rem'
    color: 'rgba(255,255,255,0.7)'
    textAlign: 'center'
    marginBottom: '4rem'

plans:
  display: 'grid'
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
  gap: '2rem'
  marginTop: '3rem'

plan:
  background: 'rgba(255,255,255,0.03)'
  borderRadius: '16px'
  padding: '2.5rem'
  transition: 'all 0.3s ease'
  border: '1px solid rgba(255,255,255,0.1)'
  ':hover':
    transform: 'translateY(-5px)'
    boxShadow: '0 15px 30px rgba(0,200,83,0.15)'
    borderColor: 'rgba(0,200,83,0.3)'

  highlight:
    background: 'rgba(0,200,83,0.05)'
    border: '1px solid rgba(0,200,83,0.3)'
    position: 'relative'
    '::before':
      content: '"MOST POPULAR"'
      position: 'absolute'
      top: '0'
      right: '2.5rem'
      transform: 'translateY(-50%)'
      background: '#00c853'
      color: '#fff'
      fontSize: '0.75rem'
      fontWeight: '600'
      padding: '0.25rem 1rem'
      borderRadius: '20px'
      letterSpacing: '1px'

  name:
    fontSize: '1.5rem'
    fontWeight: '600'
    marginBottom: '1rem'
    color: '#fff'
  
  price:
    fontSize: '3rem'
    fontWeight: '700'
    margin: '1rem 0'
    color: '#00c853'
    span:
      fontSize: '1rem'
      color: 'rgba(255,255,255,0.7)'
      fontWeight: '400'
  
  features:
    listStyle: 'none'
    padding: '0'
    margin: '2rem 0'
    li:
      padding: '0.75rem 0'
      borderBottom: '1px solid rgba(255,255,255,0.05)'
      display: 'flex'
      alignItems: 'center'
      '::before':
        content: '"✓"'
        color: '#00c853'
        marginRight: '0.75rem'
        fontWeight: 'bold'
  
  cta:
    display: 'block'
    width: '100%'
    padding: '1rem'
    borderRadius: '8px'
    textAlign: 'center'
    fontWeight: '600'
    textDecoration: 'none'
    transition: 'all 0.3s ease'
    primary:
      background: '#00c853'
      color: '#fff'
      ':hover':
        background: '#00b347'
        transform: 'translateY(-2px)'
        boxShadow: '0 5px 15px rgba(0,200,83,0.3)'
    secondary:
      background: 'transparent'
      color: '#fff'
      border: '2px solid rgba(255,255,255,0.2)'
      ':hover':
        background: 'rgba(255,255,255,0.05)'
        borderColor: 'rgba(255,255,255,0.3)'
        transform: 'translateY(-2px)'

plansList:
  - 
    name: 'Starter'
    price: 'R70'
    period: 'one-time clean'
    highlight: false
    features:
      - 'Deep clean & disinfection'
      - 'Odor elimination'
      - 'Digital proof of service'
    cta:
      text: 'Book Now'
      type: 'primary'
  - 
    name: 'Essentials'
    price: 'R120'
    period: 'per month'
    highlight: true
    features:
      - 'Everything in Starter'
      - '2 cleans per month'
      - 'Priority scheduling'
      - 'Eco-friendly products'
    cta:
      text: 'Get Started'
      type: 'primary'
  - 
    name: 'Complete'
    price: 'R200'
    period: 'per month'
    highlight: false
    features:
      - 'Everything in Essentials'
      - 'Weekly cleaning'
      - 'Premium disinfection'
      - '24/7 Support'
    cta:
      text: 'Go Premium'
      type: 'primary'
```

---

## Loved by Our Community

```yaml
style:
  background: 'linear-gradient(135deg, #0a2e1d 0%, #0a1929 100%)'
  color: '#ffffff'
  padding: '8rem 2rem'
  position: 'relative'
  overflow: 'hidden'

container:
  maxWidth: '1200px'
  margin: '0 auto'
  position: 'relative'
  zIndex: '1'

title:
  text: 'Trusted by Eco-Conscious Homes'
  style:
    fontSize: '2.5rem'
    fontWeight: '700'
    textAlign: 'center'
    marginBottom: '1rem'
    color: '#fff'

subtitle:
  text: 'Join thousands of satisfied customers across South Africa'
  style:
    fontSize: '1.25rem'
    color: 'rgba(255,255,255,0.7)'
    textAlign: 'center'
    maxWidth: '700px'
    margin: '0 auto 4rem'

testimonials:
  display: 'grid'
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
  gap: '2rem'
  padding: '0 1rem'

  item:
    background: 'rgba(255,255,255,0.03)'
    borderRadius: '16px'
    padding: '2rem'
    border: '1px solid rgba(255,255,255,0.1)'
    transition: 'all 0.3s ease'
    ':hover':
      transform: 'translateY(-5px)'
      boxShadow: '0 15px 30px rgba(0,200,83,0.1)'
      borderColor: 'rgba(0,200,83,0.3)'
    
    quote:
      fontSize: '1.1rem'
      lineHeight: '1.6'
      color: 'rgba(255,255,255,0.9)'
      fontStyle: 'italic'
      marginBottom: '1.5rem'
      position: 'relative'
      '::before':
        content: '"\201C"'
        fontSize: '4rem'
        color: 'rgba(0,200,83,0.3)'
        position: 'absolute'
        left: '-1rem'
        top: '-1.5rem'
        fontFamily: 'Georgia, serif'
        lineHeight: '1'
        zIndex: '0'
    
    author:
      display: 'flex'
      alignItems: 'center'
      marginTop: '1.5rem'
      
      avatar:
        width: '48px'
        height: '48px'
        borderRadius: '50%'
        background: 'rgba(0,200,83,0.1)'
        display: 'flex'
        alignItems: 'center'
        justifyContent: 'center'
        marginRight: '1rem'
        color: '#00c853'
        fontWeight: 'bold'
      
      info:
        display: 'flex'
        flexDirection: 'column'
        
        name:
          fontWeight: '600'
          color: '#fff'
          marginBottom: '0.25rem'
        
        role:
          fontSize: '0.9rem'
          color: 'rgba(255,255,255,0.6)'

testimonialsList:
  - 
    quote: "Sustain+ transformed our complex. The bins have never been cleaner, and the service is incredibly reliable. Our residents love it!"
    author: "Sarah M."
    role: "Resident, Cape Town"
    initials: "SM"
  - 
    quote: "The eco-friendly approach is what sold us. Amazing service that aligns with our sustainability goals. Highly recommended!"
    author: "Theo K."
    role: "Property Manager, Johannesburg"
    initials: "TK"
  - 
    quote: "As someone who cares deeply about the environment, I love that I can keep my home clean while being kind to the planet. Brilliant service!"
    author: "Lerato N."
    role: "Homeowner, Durban"
    initials: "LN"
```

---

## Ready to Experience the Difference?

```yaml
style:
  background: 'linear-gradient(135deg, #0a1929 0%, #0a2e1d 100%)'
  color: '#ffffff'
  padding: '8rem 2rem'
  textAlign: 'center'
  position: 'relative'
  overflow: 'hidden'
  '::before':
    content: '""'
    position: 'absolute'
    top: '0'
    left: '0'
    right: '0'
    bottom: '0'
    background: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29-22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z\' fill=\'%2300c853\' fill-opacity=\'0.05\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")'
    opacity: '0.6'

container:
  maxWidth: '800px'
  margin: '0 auto'
  position: 'relative'
  zIndex: '1'

title:
  text: 'Ready for a Cleaner Tomorrow?'
  style:
    fontSize: '3rem'
    fontWeight: '800'
    marginBottom: '1.5rem'
    lineHeight: '1.2'
    background: 'linear-gradient(90deg, #fff, #64ffda)'
    WebkitBackgroundClip: 'text'
    WebkitTextFillColor: 'transparent'
    display: 'inline-block'

subtitle:
  text: 'Join thousands of satisfied customers who have made the switch to sustainable bin cleaning.'
  style:
    fontSize: '1.25rem'
    color: 'rgba(255,255,255,0.8)'
    maxWidth: '600px'
    margin: '0 auto 3rem'
    lineHeight: '1.6'

ctaContainer:
  display: 'flex'
  justifyContent: 'center'
  gap: '1rem'
  flexWrap: 'wrap'

primaryCta:
  text: 'Get Started Now'
  url: '#pricing'
  style:
    background: 'linear-gradient(90deg, #00c853, #64ffda)'
    color: '#0a1929'
    padding: '1rem 2.5rem'
    borderRadius: '50px'
    fontWeight: '600'
    fontSize: '1.1rem'
    textDecoration: 'none'
    transition: 'all 0.3s ease'
    display: 'inline-block'
    ':hover':
      transform: 'translateY(-2px)'
      boxShadow: '0 10px 20px rgba(0,200,83,0.3)'

secondaryCta:
  text: 'Contact Our Team'
  url: '#contact'
  style:
    background: 'transparent'
    color: '#fff'
    padding: '1rem 2.5rem'
    borderRadius: '50px'
    border: '2px solid rgba(255,255,255,0.3)'
    fontWeight: '500'
    fontSize: '1.1rem'
    textDecoration: 'none'
    transition: 'all 0.3s ease'
    display: 'inline-block'
    ':hover':
      background: 'rgba(255,255,255,0.1)'
      transform: 'translateY(-2px)'
```
      - "4 cleans/month"
      - "Always-clean bin guarantee"
      - "Priority scheduling"

cta: "View Full Pricing"

---

## How It Works Section
---
title: "How Sustain+ Works"
steps:
  - step: 1
    title: "Book"
    description: "Choose your plan and enter your details — we’ll schedule your first clean."
  - step: 2
    title: "We Clean"
    description: "Bins are washed and disinfected on your scheduled day, after collection."
  - step: 3
    title: "Relax"
    description: "Enjoy a fresh, odor-free bin — automatically, every week or month."

---

## Complexes / Estates Section
---
title: "Manage 20 – 200+ Bins Effortlessly"
description: "We handle the bins, so your residents and staff don’t have to. Bulk scheduling, reporting, and one point of contact for trustees."
cta: "Request a Free Estate Assessment"
background: "dark"

---

## Call-to-Action Strip
---
title: "Effortless. Reliable. Eco-Friendly."
subtitle: "Set it and forget it — Sustain+ handles the dirty work for you."
cta_primary: "Get Started Today"
cta_secondary: "Learn More"

---

## Footer
---
sections:
  - title: "Company"
    links:
      - name: "About"
        href: "/about"
      - name: "Vision"
        href: "/vision"
      - name: "Contact"
        href: "/contact"
  - title: "Services"
    links:
      - name: "Residential Cleaning"
        href: "/pricing"
      - name: "Complex Cleaning"
        href: "/complex"
      - name: "Add-On Services"
        href: "/pricing#addons"
  - title: "Legal"
    links:
      - name: "Privacy Policy"
        href: "/privacy"
      - name: "Terms of Service"
        href: "/terms"
contact:
  email: "info@susplus.co.za"
  phone: "+27 51 123 4567"
social:
  - platform: "WhatsApp"
    url: "https://wa.me/your-number"
  - platform: "Instagram"
    url: "https://instagram.com/susplus"
  - platform: "Facebook"
    url: "https://facebook.com/susplus"
