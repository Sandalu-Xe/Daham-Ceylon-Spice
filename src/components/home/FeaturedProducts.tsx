import { memo } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { products } from '../../data/products';
import ProductCard from '../products/ProductCard';

const FeaturedProducts = memo(() => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section className="py-24 px-6 bg-brand-cream/50 dark:bg-brand-dark/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-serif mb-4">Featured Collection</h2>
            <p className="text-muted max-w-xl">
              A glimpse into our premium spice range, crafted for global culinary excellence.
            </p>
          </div>
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 text-brand-dark dark:text-white font-bold uppercase tracking-widest hover:opacity-80 transition-opacity"
          >
            View All Products <ArrowRight size={18} />
          </Link>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {products.map((p) => (
            <ProductCard
              key={p.image}
              title={p.title}
              image={p.image}
              images={p.images}
              description={p.description}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
});

export default FeaturedProducts;
