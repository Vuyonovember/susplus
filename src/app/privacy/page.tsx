import React from 'react';
import { Button } from '@/components/ui/button';
import { Shield, Mail, Phone, Lock, User, Home, Trash2, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

const PrivacyPage = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="prose prose-slate max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Privacy Policy</h1>
        <p className="text-muted-foreground mt-2">Last updated: {currentDate}</p>
      </div>

      <div className="space-y-12">
        <section className="space-y-4">
          <p>
            Thank you for choosing Sustain+ ("we", "our", "us"). We are committed to protecting your personal information and your right to privacy.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Lock className="h-6 w-6 text-primary" />
            1. Information We Collect
          </h2>
          <p>We collect the following information when you use our website or services:</p>
          
          <div className="bg-muted/30 p-6 rounded-lg">
            <h3 className="font-semibold mb-2">Information you provide</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <User className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>Name</span>
              </li>
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>Phone number</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>Email address</span>
              </li>
              <li className="flex items-start">
                <Home className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>Complex name (optional)</span>
              </li>
              <li className="flex items-start">
                <Home className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>Residential address</span>
              </li>
              <li className="flex items-start">
                <Trash2 className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>Number of bins</span>
              </li>
              <li className="flex items-start">
                <span className="ml-7">Additional instructions or messages submitted through forms</span>
              </li>
            </ul>
          </div>

          <div className="bg-muted/30 p-6 rounded-lg mt-6">
            <h3 className="font-semibold mb-2">Automatically collected information</h3>
            <ul className="space-y-2">
              <li>Device information</li>
              <li>Browser type</li>
              <li>Pages visited</li>
              <li>Cookies and usage data</li>
            </ul>
          </div>
          
          <p>We only collect information necessary to deliver and improve our services.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="space-y-2">
            <li>Provide bin-cleaning services</li>
            <li>Communicate regarding bookings, reminders, or updates</li>
            <li>Respond to enquiries</li>
            <li>Improve our website and service offerings</li>
            <li>Process payments</li>
            <li>Maintain safety and security</li>
          </ul>
          <p className="font-medium">We do <strong>not</strong> sell your data to third parties.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">3. Sharing Your Information</h2>
          <p>We may share your information with:</p>
          <ul className="space-y-2">
            <li>Service providers assisting in operations (e.g., SMS/Email tools)</li>
            <li>Payment processors</li>
            <li>Legal authorities when required by law</li>
          </ul>
          <p>All third parties follow strict data protection requirements.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">4. Data Security</h2>
          <p>We take reasonable steps to protect your information:</p>
          <ul className="space-y-2">
            <li>Encrypted communication</li>
            <li>Secure data storage</li>
            <li>Limited access controls</li>
          </ul>
          <p>However, no online system is 100% secure.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">5. Your Rights</h2>
          <p>You may:</p>
          <ul className="space-y-2">
            <li>Request access to your personal data</li>
            <li>Request correction of your details</li>
            <li>Request deletion of your data</li>
            <li>Withdraw consent for communication</li>
          </ul>
          <p>To exercise these rights, contact us at:</p>
          <Button variant="outline" asChild>
            <a href="mailto:info@susplus.co.za" className="no-underline">
              <Mail className="h-4 w-4 mr-2" />
              info@susplus.co.za
            </a>
          </Button>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">6. Retention of Data</h2>
          <p>We keep personal data only for as long as necessary:</p>
          <ul className="space-y-2">
            <li><strong>Active clients:</strong> data is stored for service continuity</li>
            <li><strong>Past clients:</strong> data retained for legal, billing, and audit purposes</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">7. Children's Privacy</h2>
          <p>Our service is not intended for users under the age of 16.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">8. Changes to This Privacy Policy</h2>
          <p>We may update this Privacy Policy periodically. Updates will be posted on this page with a revised "Last updated" date.</p>
        </section>

        <section className="space-y-4 bg-muted/30 p-6 rounded-lg">
          <h2 className="text-2xl font-bold text-foreground">9. Contact Us</h2>
          <p>If you have questions about this Privacy Policy:</p>
          <div className="space-y-4">
            <div>
              <p className="font-medium">Email/WhatsApp:</p>
              <div className="flex flex-wrap gap-2 mt-1">
                <Button variant="outline" asChild>
                  <a href="mailto:info@susplus.co.za" className="no-underline">
                    <Mail className="h-4 w-4 mr-2" />
                    info@susplus.co.za
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://wa.me/27825538183" target="_blank" rel="noopener noreferrer" className="no-underline">
                    <Phone className="h-4 w-4 mr-2" />
                    +27(82)-553-8183
                  </a>
                </Button>
              </div>
            </div>
            <div>
              <p className="font-medium">Website:</p>
              <Button variant="outline" asChild>
                <Link href="/" className="no-underline">
                  www.susplus.co.za
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPage;
