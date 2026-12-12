import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import FeaturedProducts from '../components/home/FeaturedProducts';
import CertificateGallery from '../components/certificates/CertificateGallery';
import ContactSection from '../components/contact/ContactSection';

const Home = () => {
  return (
    <main>
      <Hero />
      <FeaturedProducts />
      <Features />
      <section className="py-24 px-6 bg-brand-cream dark:bg-brand-dark text-brand-dark dark:text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-serif mb-4">Our Certifications</h2>
            <p className="text-muted dark:text-white/60">
              View our company incorporation and food importer registration documents.
            </p>
          </div>
          <CertificateGallery />
        </div>
      </section>
      <ContactSection />
    </main>
  );
};

export default Home;
