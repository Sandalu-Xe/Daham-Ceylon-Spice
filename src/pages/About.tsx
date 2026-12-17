import { memo } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, Leaf, PackageCheck, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { site } from '../config/site';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65 },
};

const values = [
  {
    icon: Leaf,
    title: 'Rooted in Ceylon',
    text: 'A collection inspired by Sri Lanka’s rich spice heritage, from fragrant cinnamon to warming cloves and bold black pepper.',
  },
  {
    icon: PackageCheck,
    title: 'Made for your kitchen',
    text: 'Whole spices and ground favourites, with clear product details to help you choose the right flavour for your cooking.',
  },
  {
    icon: Globe2,
    title: 'A personal connection',
    text: 'Based in New Zealand, we help home cooks and business buyers discover Ceylon spices with friendly, direct support.',
  },
];

const About = memo(() => (
  <main className="overflow-hidden">
    <section
      aria-labelledby="about-title"
      className="bg-[#151915] text-brand-cream pt-32 pb-12 sm:pt-40 sm:pb-20 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 text-brand-gold text-xs tracking-[0.2em] mb-10">
          <span className="w-10 h-px bg-brand-gold" /> Our story
        </div>
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-20 items-center">
          <motion.div {...reveal}>
            <h1
              id="about-title"
              className="text-5xl sm:text-7xl xl:text-8xl leading-[1.08] tracking-tight"
            >
              A little Ceylon.
              <br />
              <span className="italic text-brand-gold">A world of flavour.</span>
            </h1>
            <p className="mt-8 max-w-lg text-base sm:text-lg leading-relaxed text-white/65">
              The warmth of cinnamon. The depth of cloves. The familiar aroma of a curry coming
              together. This is the heart of Daham Ceylon Spice.
            </p>
            <Link
              to="/collection"
              className="mt-9 inline-flex items-center gap-6 rounded-full bg-brand-gold px-7 py-4 text-brand-dark font-medium hover:bg-[#e3c35c] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
            >
              Explore our spices <ArrowRight size={18} />
            </Link>
          </motion.div>
          <motion.figure {...reveal} className="relative">
            <div className="rounded-t-[9rem] sm:rounded-t-[13rem] overflow-hidden aspect-[4/4.3] border border-white/10">
              <img
                src="/assets/images/optimized/about-960.webp"
                srcSet="/assets/images/optimized/about-960.webp 960w, /assets/images/optimized/about-1920.webp 1920w"
                sizes="(min-width: 1024px) 45vw, 100vw"
                alt="Cinnamon-coloured spice powders and whole spices arranged on silver spoons"
                width={800}
                height={533}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-3 border-b border-white/15 py-5 text-xs tracking-wide text-white/60">
              <span>Sri Lankan roots. New Zealand home.</span>
              <span className="text-brand-gold">Daham Ceylon Spice</span>
            </figcaption>
          </motion.figure>
        </div>
        <a
          href="#our-story"
          className="mt-12 inline-flex items-center gap-3 text-sm text-white/60 hover:text-brand-gold transition-colors"
        >
          <ArrowDown size={16} /> Discover what brings us together
        </a>
      </div>
    </section>

    <section id="our-story" aria-labelledby="story-title" className="px-6 py-20 sm:py-28">
      <motion.div
        {...reveal}
        className="max-w-7xl mx-auto grid lg:grid-cols-[0.65fr_1.35fr] gap-8 lg:gap-20"
      >
        <div>
          <p className="text-sm text-brand-mustard mb-5">More than an ingredient</p>
          <h2 id="story-title" className="text-4xl sm:text-5xl leading-tight">
            Good food starts
            <br />
            with a <em className="text-brand-mustard">good story.</em>
          </h2>
        </div>
        <div className="lg:pt-9">
          <p className="font-serif text-2xl sm:text-3xl leading-relaxed">
            We believe the simplest ingredients can create the most memorable meals.
          </p>
          <p className="mt-6 text-base leading-8 text-[var(--color-muted)] max-w-2xl">
            Daham Ceylon Spice brings the flavours of Sri Lanka to everyday cooking in New Zealand.
            Our collection celebrates the spices that give Ceylon cuisine its character —
            thoughtfully presented for your kitchen, your table, or your business.
          </p>
          <p className="mt-4 text-base leading-8 text-[var(--color-muted)] max-w-2xl">
            Whether you are rediscovering a family recipe or trying something new, we are here to
            help you find the right spice and make it your own.
          </p>
        </div>
      </motion.div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 lg:gap-12 mt-16 pt-12 border-t border-brand-gold/25">
        {values.map(({ icon: Icon, title, text }, index) => (
          <motion.article key={title} {...reveal}>
            <div className="flex items-center justify-between mb-6">
              <Icon size={26} strokeWidth={1.3} className="text-brand-mustard" />
              <span className="text-xs text-[var(--color-muted)]">0{index + 1}</span>
            </div>
            <h3 className="text-2xl mb-4">{title}</h3>
            <p className="text-sm leading-7 text-[var(--color-muted)]">{text}</p>
          </motion.article>
        ))}
      </div>
    </section>

    <section aria-labelledby="confidence-title" className="px-6 pb-20 sm:pb-28">
      <motion.div
        {...reveal}
        className="max-w-7xl mx-auto rounded-3xl bg-[#ece8dc] dark:bg-[#20251f] p-8 sm:p-12 lg:p-16 grid lg:grid-cols-2 gap-10 lg:gap-20 items-center"
      >
        <div>
          <p className="text-sm text-brand-mustard mb-5">Get to know us</p>
          <h2 id="confidence-title" className="text-3xl sm:text-5xl leading-tight">
            Real people.
            <br />
            <em>Open conversations.</em>
          </h2>
          <p className="mt-6 text-[var(--color-muted)] leading-7">
            Have a question about a product or a bulk order? Speak directly with our team. You can
            also explore our company registration and food importer documents.
          </p>
          <Link
            to="/certification"
            className="inline-flex items-center gap-3 mt-7 font-medium border-b border-brand-mustard pb-2 hover:text-brand-mustard"
          >
            View our certifications <ArrowRight size={16} />
          </Link>
        </div>
        <div className="lg:border-l border-brand-gold/25 lg:pl-16">
          <p className="text-xs text-brand-mustard mb-3">Find us in New Zealand</p>
          <p className="font-serif text-2xl leading-relaxed">Wellsford, Auckland</p>
          <p className="text-sm leading-7 text-[var(--color-muted)] mt-3">{site.address}</p>
          <a
            href={`mailto:${site.email}`}
            className="block text-sm mt-5 break-all hover:text-brand-mustard"
          >
            {site.email}
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-8 mt-8 rounded-full px-7 py-4 bg-brand-dark text-white dark:bg-brand-gold dark:text-brand-dark hover:opacity-80 transition-opacity"
          >
            Let’s talk spices <ArrowRight size={18} />
          </Link>
        </div>
      </motion.div>
    </section>
  </main>
));

export default About;
