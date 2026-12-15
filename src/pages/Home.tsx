import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import FeaturedProducts from '../components/home/FeaturedProducts';
import QualitySection from '../components/home/QualitySection';
import ContactSection from '../components/contact/ContactSection';

const Home = () => {
  return (
    <main>
      <Hero />
      <FeaturedProducts />
      <Features />
      <QualitySection />
      <ContactSection />
    </main>
  );
};

export default Home;
