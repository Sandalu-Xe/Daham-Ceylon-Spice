import { memo } from 'react';
import { motion } from 'motion/react';
import { Award, MessageSquare, Truck, ShoppingBag } from 'lucide-react';

const Features = memo(() => {
  const features = [
    {
      icon: <Award className="w-8 h-8 text-brand-gold" />,
      title: 'More for Less',
      desc: 'Our spices have a concentrated flavor that is more intense than other brands, meaning you use less and still achieve rich, authentic taste.',
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-brand-gold" />,
      title: 'Customer Service',
      desc: 'Service is essential to our brand ethos. Our team is committed to quick responses and providing personalized services to meet specific needs.',
    },
    {
      icon: <Truck className="w-8 h-8 text-brand-gold" />,
      title: 'On-time Delivery',
      desc: 'We know that timely delivery is crucial for our customers, which is why we have a reliable shipping and logistics system in place.',
    },
    {
      icon: <ShoppingBag className="w-8 h-8 text-brand-gold" />,
      title: 'Bulk Options',
      desc: 'We offer bulk pricing options for larger quantities, ideal for players in the F&B industry looking to control costs without sacrificing quality.',
    },
  ];

  return (
    <section className="py-24 px-6 bg-brand-cream dark:bg-brand-dark/40">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif mb-4">Why Choose us?</h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: 'easeOut' }}
              className="text-center group"
            >
              <div className="mb-6 flex justify-center transform group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300">
                {f.icon}
              </div>
              <h3 className="text-xl font-serif mb-4">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Features;
