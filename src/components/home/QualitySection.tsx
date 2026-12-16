import { ArrowRight, Award } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { certificates } from '../../data/certificates';

const standards = ['ISO Certified', 'Organic Standards', 'Ethical Sourcing'];

export default function QualitySection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="home-quality-title"
      className="overflow-hidden bg-brand-dark px-6 py-24 text-white lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.6 }}
        >
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-brand-gold">
            Trusted &amp; Certified
          </p>
          <h2
            id="home-quality-title"
            className="font-serif text-4xl leading-tight sm:text-5xl xl:text-6xl"
          >
            Uncompromising
            <span className="mt-3 block italic text-brand-gold">Standards</span>
          </h2>
          <p className="mt-10 max-w-xl text-base leading-relaxed text-white/60 lg:text-lg">
            Daham Ceylon Spice is a legally registered and certified exporter in Sri Lanka. We
            adhere to the highest international quality control standards to ensure pure, safe, and
            authentic spice delivery.
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-6">
            {standards.map((standard) => (
              <li
                key={standard}
                className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest sm:text-sm"
              >
                <Award aria-hidden="true" className="h-6 w-6 shrink-0 text-brand-gold" />
                {standard}
              </li>
            ))}
          </ul>
          <Link
            to="/certification"
            className="mt-10 inline-flex max-w-full items-center justify-center gap-4 rounded-full bg-white px-6 py-5 text-center text-xs font-bold uppercase tracking-widest text-brand-dark transition-colors hover:bg-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold sm:px-8 sm:text-sm"
          >
            Learn more about quality
            <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
          </Link>
        </motion.div>

        <div className="relative isolate mx-auto grid w-full max-w-xl grid-cols-2 gap-5 px-3 pb-8 sm:gap-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-brand-gold/10 blur-3xl"
          />
          {certificates.map((certificate, index) => (
            <motion.a
              key={certificate.url}
              href={certificate.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${certificate.title} in full size`}
              initial={{ opacity: 0, y: reducedMotion ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: reducedMotion ? 0 : 0.6,
                delay: reducedMotion ? 0 : index * 0.15,
              }}
              className={`group block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold ${index === 1 ? 'mt-8 sm:mt-10' : ''}`}
            >
              <div
                className={`relative overflow-hidden rounded-xl border border-white/20 bg-white shadow-2xl transition-transform duration-500 motion-safe:group-hover:rotate-0 ${index === 0 ? '-rotate-2' : 'rotate-2'}`}
              >
                <img
                  src={certificate.preview}
                  srcSet={certificate.srcSet}
                  sizes="(min-width: 1024px) 420px, 85vw"
                  decoding="async"
                  alt={`${certificate.title} — Daham Ceylon Spice Limited`}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-contain"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
