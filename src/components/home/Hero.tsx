import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Hero = memo(() => {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y: reduceMotion ? 0 : y1 }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          src="/assets/images/optimized/hero-1920.webp"
          srcSet="/assets/images/optimized/hero-960.webp 960w, /assets/images/optimized/hero-1920.webp 1920w"
          sizes="100vw"
          alt="Premium Ceylon Spices"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-8xl font-serif text-white leading-tight mb-8"
          >
            The Purest <span className="italic text-brand-gold">Ceylon Soul</span> <br /> in Every
            Grain.
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed"
          >
            Directly sourced from the heart of Sri Lankan hills. We deliver premium grade, ethically
            grown spices to the global market with unmatched purity standards.
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/collection"
              className="w-full sm:w-auto px-10 py-4 bg-brand-gold text-brand-dark font-bold uppercase tracking-widest hover:bg-brand-mustard transition-all transform hover:scale-105 flex items-center justify-center gap-2 rounded-full"
            >
              Explore Collection <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-10 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white/20 transition-all flex items-center justify-center rounded-full"
            >
              Bulk Quote (B2B)
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: reduceMotion ? 0 : [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50"
      >
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
});

export default Hero;
