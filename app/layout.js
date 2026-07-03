import './globals.css';

export const metadata = {
  title: 'George & Milton — Global HR, People Practices & Culture Advisory',
  description:
    'George & Milton is a global HR, People Practices, and Culture advisory combining executive search, people strategy and culture transformation under one advisory model — helping growing businesses hire better, retain longer, and scale faster.',
  keywords: [
    'HR consulting',
    'executive search',
    'people strategy',
    'culture transformation',
    'leadership advisory',
    'talent strategy',
    'George and Milton',
  ],
  authors: [{ name: 'George & Milton' }],
  openGraph: {
    title: 'George & Milton — Global HR & Culture Advisory',
    description:
      'A global people and culture excellence advisory firm. We hire better, retain longer, and scale faster.',
    type: 'website',
    siteName: 'George & Milton',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'George & Milton — Global HR & Culture Advisory',
    description:
      'A global people and culture excellence advisory firm. We hire better, retain longer, and scale faster.',
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: '#070B11',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'George & Milton',
    description:
      'A global HR, People Practices, and Culture advisory combining executive search, people strategy and culture transformation.',
    url: '/',
    sameAs: [],
  };

  return (
    <html lang="en">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
