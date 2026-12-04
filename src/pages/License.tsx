import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { Helmet } from 'react-helmet-async';

const License = () => {
  return (
    <div className="min-h-screen bg-black text-white font-montserrat">
      <Helmet>
        <title>Image Licence | MA Tailor Karachi</title>
        <meta name="description" content="Licence terms for the photographs and images on the MA Tailor website. All images are copyright of MA Tailor and may only be used with permission." />
        <link rel="canonical" href="https://matailor.lovable.app/license" />
        <meta property="og:title" content="Image Licence | MA Tailor" />
        <meta property="og:description" content="Licence terms for the images on the MA Tailor website." />
        <meta property="og:url" content="https://matailor.lovable.app/license" />
        <meta property="og:type" content="website" />
      </Helmet>
      <Navbar />
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-playfair font-bold text-center mb-8 text-gold">
          Image Licence
        </h1>
        <div className="max-w-4xl mx-auto space-y-8">
          <section>
            <h2 className="text-2xl font-playfair font-bold mb-4 text-gold">Copyright</h2>
            <p className="text-gray-300 leading-relaxed">
              All photographs and images displayed on this website are the copyrighted work of MA Tailor.
              © 2026 MA Tailor. All rights reserved.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-playfair font-bold mb-4 text-gold">Permitted Use</h2>
            <p className="text-gray-300 leading-relaxed">
              You may view the images on this website and share a link to the page where an image appears.
              The images may not be copied, downloaded for reuse, reproduced, distributed, published or
              used commercially without prior written permission from MA Tailor.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-playfair font-bold mb-4 text-gold">How to Acquire a Licence</h2>
            <p className="text-gray-300 leading-relaxed">
              To request a licence to use one of our images, please contact us on WhatsApp at{' '}
              <a href="https://wa.me/923070125273" className="text-gold hover:underline">+92 307 0125273</a>{' '}
              or through our <a href="/contact" className="text-gold hover:underline">contact page</a>.
              Please tell us which image you would like to use and how you plan to use it, and we will
              confirm the licence terms.
            </p>
          </section>

          <section>
            <p className="text-gray-400 text-sm">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </section>
        </div>
      </div>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default License;
