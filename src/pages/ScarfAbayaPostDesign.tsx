import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const WHATSAPP_LINK = 'https://wa.me/923070125273';

const designs = [
  {
    title: 'Product Posts',
    body: 'Single scarf or abaya posts with the price and colour options shown clearly, so customers can decide in seconds.',
  },
  {
    title: 'New Collection Posts',
    body: 'Launch posts for Eid, Ramadan, wedding and winter collections that build excitement before the first piece sells.',
  },
  {
    title: 'Sale & Offer Posts',
    body: 'Discount and bundle-offer posts that stand out in the feed and bring customers to your WhatsApp.',
  },
  {
    title: 'Colour-Variant Posts',
    body: 'One design, all colours in a single post — no need to post the same abaya ten times.',
  },
  {
    title: 'Reel Covers & Story Designs',
    body: 'Matching reel covers and story designs so your whole profile looks like one professional brand.',
  },
  {
    title: 'Festive Posts',
    body: 'Ramadan, Eid, Mother\u2019s Day and seasonal greetings designed with your branding.',
  },
];

const reasons = [
  'Modest fashion knowledge from the stitching trade — we know how fabric drapes and falls',
  'Facebook and Instagram sizes, ready to post',
  'Your logo, colours and brand style kept consistent on every post',
  'Fast turnaround, with revisions until it looks right',
];

const steps = [
  'WhatsApp us your product photos',
  'Tell us the offer, colours and text you want on the post',
  'We design it and send it to you for approval',
  'You post it — or ask about weekly and monthly packages',
];

const ScarfAbayaPostDesign = () => {
  const url = 'https://matailor.lovable.app/scarf-abaya-post-design';
  const title = 'Scarf & Abaya Social Media Post Design | MA Tailor';
  const metaDescription =
    'MA Tailor designs social media posts for scarf, hijab and abaya brands — product, collection, sale and festive posts for Facebook and Instagram, ready to post. Message us on WhatsApp +92 307 0125273.';

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://matailor.lovable.app/' },
      { '@type': 'ListItem', position: 2, name: 'Scarf & Abaya Social Media Post Design', item: url },
    ],
  };

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Scarf & Abaya Social Media Post Design',
    serviceType: 'Social Media Post Design for Scarf & Abaya Brands',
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
          content="scarf post design, abaya post design, hijab brand social media design, modest fashion post design, abaya Facebook post design, scarf Instagram post design"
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
              Social Media Post Design for Scarf &amp; Abaya Brands
            </h1>
            <p className="text-base md:text-lg text-gray-300 mb-8">
              Beautiful posts that make your scarves and abayas look as good online as they do in
              hand — designed for Facebook and Instagram, ready to post.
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
              Post Design by People Who Know Modest Fashion
            </h2>
            <p className="text-gray-300 leading-relaxed">
              MA Tailor designs social media posts specially for scarf, hijab and abaya brands. We
              understand modest fashion — the drape of the fabric, the fall of an abaya, the
              colours that sell in each season — because stitching ladies&rsquo; and kids&rsquo;
              clothing is our own work. Send us your product photos, and we turn them into clean,
              attractive posts your customers will stop scrolling for.
            </p>
          </div>
        </section>

        <section className="py-12 bg-gray-900">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-gold mb-6">
              What We Design
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {designs.map((d) => (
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
              Why Brands Choose MA Tailor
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
              Ready for Posts That Sell Your Collection?
            </h2>
            <p className="text-gray-300 mb-6">
              Send your product photos on WhatsApp and tell us what you are launching. Rates are
              shared on WhatsApp.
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

export default ScarfAbayaPostDesign;
