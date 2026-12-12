import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const WHATSAPP_LINK = 'https://wa.me/923070125273';

const creations = [
  {
    title: 'Reels',
    body: 'Product reels, offer reels and presenter-style reels made from your photos and videos — ready for Facebook, Instagram and TikTok.',
  },
  {
    title: 'Post Designs',
    body: 'Product, new collection, sale and festive post designs that stop the scroll and bring customers to your WhatsApp.',
  },
  {
    title: 'Reel Covers & Stories',
    body: 'Matching reel covers and story designs so your whole profile looks like one professional brand.',
  },
  {
    title: 'Monthly Content Packages',
    body: 'A full posts + reels calendar for your brand, planned and designed in advance so you never miss a day of posting.',
  },
  {
    title: 'Captions & Hashtags',
    body: 'Ready-to-paste captions with hashtags written for every reel and post we create.',
  },
  {
    title: 'For Every Kind of Brand',
    body: 'Boutiques, salons, cafés, shops and online brands — including modest fashion, pet and coffee businesses we already create for daily.',
  },
];

const reasons = [
  'A daily content system already running across 10+ Facebook Pages and Instagram accounts',
  'Facebook, Instagram and TikTok sizes, ready to post',
  'Your logo, colours and brand style kept consistent on every reel and post',
  'Fast turnaround, with revisions until it looks right',
];

const steps = [
  'WhatsApp us your product photos or videos',
  'Tell us the offer and text you want on the reel or post',
  'We create it and send it to you for approval',
  'You post it — or take a weekly or monthly content package',
];

const SocialMediaContentCreator = () => {
  const url = 'https://matailor.lovable.app/social-media-content-creator';
  const title = 'Social Media Content Creator & Reels Service | MA Tailor';
  const metaDescription =
    'We create reels and social media posts for boutiques, salons, cafés, shops and online brands — ready to post on Facebook, Instagram and TikTok. Message us on WhatsApp +92 307 0125273.';

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://matailor.lovable.app/' },
      { '@type': 'ListItem', position: 2, name: 'Social Media Content Creator & Reels', item: url },
    ],
  };

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Social Media Content Creator & Reels Service',
    serviceType: 'Reels and Social Media Content Creation for Brands',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Ma Tailor',
      url: 'https://matailor.lovable.app',
      telephone: '+92-307-0125273',
      address: { '@type': 'PostalAddress', addressCountry: 'PK', addressRegion: 'Punjab' },
    },
    areaServed: ['Pakistan', 'United States', 'United Kingdom', 'Canada', 'United Arab Emirates'],
    description: metaDescription,
    url,
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={metaDescription} />
        <meta
          name="keywords"
          content="social media content creator, reels creator for brands, reel making service, social media post design, content creator for boutiques, Facebook Instagram TikTok content service"
        />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={metaDescription} />
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Helmet>

      <div className="min-h-screen bg-black text-white font-montserrat">
        <Navbar />

        <section className="pt-36 pb-12 bg-gradient-to-b from-gray-900 to-black">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h1 className="text-3xl md:text-5xl font-playfair font-bold mb-6">
              Social Media Content Creator &amp; Reels for Brands
            </h1>
            <p className="text-base md:text-lg text-gray-300 mb-8">
              We create reels and social media posts that bring customers — for boutiques, salons,
              cafés, shops and online brands. Ready to post on Facebook, Instagram and TikTok.
            </p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <Button className="bg-gold hover:bg-gold-dark text-black">
                Message Us on WhatsApp +92 307 0125273
              </Button>
            </a>
          </div>
        </section>

        <section className="py-12 bg-black">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-gold mb-3">
              Content Created Daily, Not Once in a While
            </h2>
            <p className="text-gray-300 leading-relaxed">
              MA Digital Hub creates AI-powered reels and post designs every day across 10+
              Facebook Pages and Instagram accounts — animal presenter reels, café reels,
              fashion and boutique designs, and posters. That same daily system now creates
              content for your brand: send us your product photos or videos, and we turn them
              into reels and posts your customers will stop scrolling for.
            </p>
          </div>
        </section>

        <section className="py-12 bg-gray-900">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-gold mb-6">
              What We Create
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {creations.map((d) => (
                <article key={d.title} className="p-5 rounded-lg border border-gray-700">
                  <h3 className="text-lg font-playfair font-semibold text-white mb-2">{d.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{d.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-black">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-gold mb-6">
              Why Brands Choose Us
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {reasons.map((r) => (
                <li key={r} className="flex items-start gap-2 text-gray-200">
                  <Check className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-12 bg-gray-900">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-gold mb-6">
              How It Works
            </h2>
            <ol className="space-y-3">
              {steps.map((s, i) => (
                <li key={s} className="flex items-start gap-3 text-gray-200">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-black font-bold text-sm">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-12 bg-gradient-to-b from-gray-900 to-black">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <h2 className="text-2xl md:text-3xl font-playfair font-bold mb-4">
              Ready for Reels and Posts That Bring Customers?
            </h2>
            <p className="text-gray-300 mb-6">
              Send your product photos or videos on WhatsApp and tell us about your brand. Rates
              are shared on WhatsApp.
            </p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <Button className="bg-gold hover:bg-gold-dark text-black">
                Message Us on WhatsApp +92 307 0125273
              </Button>
            </a>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default SocialMediaContentCreator;
