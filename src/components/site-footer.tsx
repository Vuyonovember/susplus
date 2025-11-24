import Link from 'next/link';
import { Icons } from '@/components/icons';

const footerLinks = [{
    title: 'Company',
    items: [
      { title: 'About Us', href: '/about' },
      { title: 'Contact Us', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    items: [
      { title: 'Privacy Policy', href: '/privacy' },
    ],
  },
];

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/susplus.co.za',
    icon: 'instagram',
  },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background/95">
      <div className="container py-10 sm:py-12 md:py-16 px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:gap-10 md:grid-cols-3 lg:grid-cols-4">
          <div className="col-span-2 sm:col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center space-x-2">
              <img 
                src="/logo/Vector 1.png" 
                alt="Sustain+ Logo" 
                className="h-10 w-auto"
              />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Sustain+ is a eco-hygiene company that provides sustainable, convenient hygiene and maintenance for homes, complexes and businesses
            </p>
            <div className="mt-6 flex space-x-5">
              {socialLinks.map((item) => {
                const iconProps = { [item.icon]: true, className: 'h-5 w-5' };
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors p-1 -m-1 rounded-full hover:bg-gray-800/50"
                  >
                    <span className="sr-only">{item.name}</span>
                    <Icons {...iconProps} logo="" />
                  </a>
                );
              })}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-medium text-foreground">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {section.items.map((item) => (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-sm font-medium text-foreground mb-4">Contact Us</h3>
            <ul className="mt-4 space-y-2">
              <li className="flex items-start">
                <Icons mail className="mr-2 h-4 w-4 mt-0.5 text-muted-foreground" logo="" />
                <a
                  href="mailto:info@susplus.co.za"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  info@susplus.co.za
                </a>
              </li>
              <li className="flex items-start">
                <Icons phone className="mr-2 h-4 w-4 mt-0.5 text-muted-foreground" logo="" />
                <a
                  href="tel:+27825538183"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  +27(82)-553-8183
                </a>
              </li>
              <li className="flex items-start">
                <Icons mapPin className="mr-2 h-4 w-4 mt-0.5 text-muted-foreground" logo="" />
                <span className="text-sm text-muted-foreground">
                  Bloemfontein, South Africa
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {currentYear} Sustain+. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
