import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  metadataBase: new URL('https://sustainplus.co.za'),
  title: 'Sustain+ | Professional Bin Cleaning Services',
  description: 'Eco-friendly bin cleaning services for homes and complexes. Keep your environment clean and hygienic with our professional cleaning solutions.',
  keywords: ['bin cleaning', 'waste management', 'eco-friendly cleaning', 'sanitation services', 'South Africa'],
  openGraph: {
    title: 'Sustain+ | Professional Bin Cleaning Services',
    description: 'Eco-friendly bin cleaning services for homes and complexes.',
    siteName: 'Sustain+',
    locale: 'en_ZA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sustain+ | Professional Bin Cleaning Services',
    description: 'Eco-friendly bin cleaning services for homes and complexes.',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#10B981' },
    { media: '(prefers-color-scheme: dark)', color: '#0F172A' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(
        'min-h-screen bg-gray-950 text-white font-sans antialiased',
        inter.variable
      )}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <SiteHeader />
          <main className="pt-16">
            {children}
          </main>
          <SiteFooter />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
