
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import WhatsAppFloat from "./components/WhatsAppFloat";
import BottomNav from "./components/BottomNav";
import TailorAssistant from "./components/TailorAssistant";
import Breadcrumbs from "./components/Breadcrumbs";
import MetaPixelTracker from "./components/MetaPixelTracker";
import DesignLeadBanner from "./components/DesignLeadBanner";
import Index from "./pages/Index";


// Lazy load all non-homepage routes
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Videos = lazy(() => import("./pages/Videos"));
const Reviews = lazy(() => import("./pages/Reviews"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Booking = lazy(() => import("./pages/Booking"));
const BulkOrders = lazy(() => import("./pages/BulkOrders"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const BlogSeoAudit = lazy(() => import("./pages/BlogSeoAudit"));
const AIDesignStudio = lazy(() => import("./pages/AIDesignStudio"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfUse = lazy(() => import("./pages/TermsOfUse"));
const License = lazy(() => import("./pages/License"));
const Career = lazy(() => import("./pages/Career"));
const Services = lazy(() => import("./pages/Services"));
const ServiceLanding = lazy(() => import("./pages/ServiceLanding"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const TrackOrder = lazy(() => import("./pages/TrackOrder"));
const PakistaniTailorOnline = lazy(() => import("./pages/PakistaniTailorOnline"));
const OnlineTailorKarachi = lazy(() => import("./pages/OnlineTailorKarachi"));
const CountryLanding = lazy(() => import("./pages/CountryLanding"));
const BridalDressStitching = lazy(() => import("./pages/BridalDressStitching"));
const ShalwarKameezStitching = lazy(() => import("./pages/ShalwarKameezStitching"));
const TailorNearMe = lazy(() => import("./pages/TailorNearMe"));
const TailorNearMeArea = lazy(() => import("./pages/TailorNearMeArea"));
const BlogTaxonomy = lazy(() => import("./pages/BlogTaxonomy"));
const SpecialDiscountOffers = lazy(() => import("./pages/SpecialDiscountOffers"));
const SpecialDiscountOfferDetail = lazy(() => import("./pages/SpecialDiscountOfferDetail"));
const DigitalServices = lazy(() => import("./pages/DigitalServices"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Admin = lazy(() => import("./pages/Admin"));
const AdminLogin = lazy(() => import("./pages/admin/Login"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false,
    },
  },
});

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
  </div>
);


// Content-creator service page lives on Cloudflare Pages, not Lovable.
const ExternalRedirect = ({ to }: { to: string }) => {
  useEffect(() => { window.location.replace(to); }, [to]);
  return <PageLoader />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <WhatsAppFloat />
      <TailorAssistant />
      <BrowserRouter>
        <MetaPixelTracker />
        <DesignLeadBanner />
        <Suspense fallback={<PageLoader />}>
          <Breadcrumbs />
          <main>

            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/videos" element={<Videos />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/bulk-orders" element={<BulkOrders />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/category/:category" element={<BlogTaxonomy mode="category" />} />
              <Route path="/blog/tag/:tag" element={<BlogTaxonomy mode="tag" />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/admin/blog-seo-audit" element={<BlogSeoAudit />} />
              <Route path="/admin/login" element={<><Helmet><meta name="robots" content="noindex, nofollow" /></Helmet><AdminLogin /></>} />
              <Route path="/admin/*" element={<><Helmet><meta name="robots" content="noindex, nofollow" /></Helmet><Admin /></>} />
              <Route path="/ai-design-studio" element={<AIDesignStudio />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-use" element={<TermsOfUse />} />
              <Route path="/license" element={<License />} />
              <Route path="/career" element={<Career />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceLanding />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/track-order" element={<TrackOrder />} />
              <Route path="/pakistani-tailor-online" element={<PakistaniTailorOnline />} />
              <Route path="/online-tailor-karachi" element={<OnlineTailorKarachi />} />
              <Route path="/online-tailor-uk" element={<CountryLanding countryKey="uk" />} />
              <Route path="/online-tailor-usa" element={<CountryLanding countryKey="usa" />} />
              <Route path="/online-tailor-canada" element={<CountryLanding countryKey="canada" />} />
              <Route path="/bridal-dress-stitching" element={<BridalDressStitching />} />
              <Route path="/shalwar-kameez-stitching" element={<ShalwarKameezStitching />} />
              <Route path="/tailor-near-me" element={<TailorNearMe />} />
              <Route path="/tailor-near-me/:area" element={<TailorNearMeArea />} />
              <Route path="/special-discount-offers" element={<SpecialDiscountOffers />} />
              <Route path="/special-discount-offers/:slug" element={<SpecialDiscountOfferDetail />} />
              <Route path="/digital-services" element={<DigitalServices />} />
              <Route path="/social-media-content-creator" element={<ExternalRedirect to="https://ma-content-creator.pages.dev/" />} />
              <Route path="/scarf-abaya-post-design" element={<ExternalRedirect to="https://ma-content-creator.pages.dev/" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <BottomNav />
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
