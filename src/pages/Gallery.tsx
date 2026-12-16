import { useState } from 'react';
import { motion } from 'motion/react';
import ProductPreview from '../components/products/ProductPreview';
import ProductCard from '../components/products/ProductCard';
import { products, type Product } from '../data/products';

export default function Gallery() {
  const [selected, setSelected] = useState<{ product: Product; index: number } | null>(null);

  return (
    <main className="min-h-screen bg-brand-cream dark:bg-brand-dark pt-32 pb-20 px-6 text-brand-dark dark:text-white">
      <div className="max-w-7xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <p className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-4">
            {products.length} products
          </p>
          <h1 className="text-4xl md:text-6xl font-serif mb-4">Our Product Gallery</h1>
          <p className="text-muted dark:text-white/60 max-w-2xl mx-auto">
            Explore our full spice collection. Hover over or tap a packet to see its reverse, or
            select View larger for a closer look.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onViewImage={(index) => setSelected({ product, index })}
            />
          ))}
        </div>
      </div>

      <ProductPreview selected={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
