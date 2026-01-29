import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: 'Caster Zamora | Developer Portfolio',
    template: '%s | Caster Zamora',
  },
  description: 'A showcase of my projects, skills, and growth journey as a developer',
  keywords: ['developer', 'portfolio', 'projects', 'web development', 'Caster Zamora'],
  authors: [{ name: 'Caster Zamora' }],
  openGraph: {
    title: 'Caster Zamora | Developer Portfolio',
    description: 'A showcase of my projects, skills, and growth journey',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Caster Zamora | Developer Portfolio',
    description: 'A showcase of my projects, skills, and growth journey',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-primary text-slate-100">
        {children}
      </body>
    </html>
  );
}
