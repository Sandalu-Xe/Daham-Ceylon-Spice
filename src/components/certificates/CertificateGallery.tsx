import { certificates } from '../../data/certificates';
import { motion } from 'motion/react';

export default function CertificateGallery() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
      {certificates.map((certificate) => (
        <motion.article
          key={certificate.url}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-white/5 p-4 md:p-6 rounded-2xl border border-brand-dark/10 dark:border-white/10 shadow-xl flex flex-col"
        >
          <a
            href={certificate.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${certificate.title} in full size`}
            className="block rounded-lg overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold"
          >
            <img
              src={certificate.preview}
              srcSet={certificate.srcSet}
              sizes="(min-width: 1024px) 420px, 85vw"
              decoding="async"
              alt={`${certificate.title} — Daham Ceylon Spice Limited`}
              className="w-full aspect-[3/4] object-contain bg-white"
              loading="lazy"
            />
          </a>
          <div className="mt-6 pt-6 border-t border-brand-dark/10 dark:border-white/10 text-center">
            <h3 className="text-xl font-serif text-brand-dark dark:text-brand-gold">
              {certificate.title}
            </h3>
            <p className="mt-2 text-sm text-muted dark:text-white/60">{certificate.issuer}</p>
            <a
              href={certificate.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-6 px-6 py-3 rounded-full bg-brand-dark dark:bg-brand-gold text-white dark:text-brand-dark text-xs font-bold uppercase tracking-widest hover:opacity-90"
            >
              View Large Version
            </a>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
