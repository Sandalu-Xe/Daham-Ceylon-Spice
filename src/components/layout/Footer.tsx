import { navigation, site } from '../../config/site';
import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const Footer = memo(() => (
  <footer className="bg-brand-dark text-white pt-24 pb-28 px-6 border-t border-white/5 overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20"
      >
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-auto flex items-center justify-center">
              <img
                src="/assets/images/optimized/logo-192.webp"
                alt="Daham Ceylon Spice "
                className="h-full w-auto object-contain"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-2xl font-bold tracking-tighter text-brand-gold uppercase">
              Daham Ceylon <span className="text-white">Spice</span>
            </span>
          </div>
          <p className="text-white/50 max-w-md mb-8 leading-relaxed">
            Redefining the spice trade through ethical sourcing and uncompromising luxury. Your
            premium partner for Ceylon's finest exports.
          </p>
          <div className="flex gap-1">
            {[
              {
                icon: '/assets/icons/facebook.svg',
                href: site.facebookUrl,
                label: 'Facebook',
                color: 'bg-[#0866ff]',
              },
              {
                icon: '/assets/icons/instagram.svg',
                href: site.instagramUrl,
                label: 'Instagram',
                color: 'bg-gradient-to-tr from-[#ffdc80] via-[#fd1d1d] to-[#833ab4]',
              },
              {
                icon: '/assets/icons/whatsapp.svg',
                href: site.whatsappUrl,
                label: 'WhatsApp',
                color: 'bg-[#128c4b]',
              },
            ].map(({ icon, href, label, color }) => (
              <motion.a
                key={href}
                aria-label={label}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full flex items-center justify-center hover:brightness-110 transition-[filter] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center ${color}`}>
                  <img src={icon} alt="" width={16} height={16} className="brightness-0 invert" />
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-brand-gold">
            Contact
          </h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 hover:text-brand-gold transition-colors cursor-pointer"
              >
                <Mail size={16} className="shrink-0" />{' '}
                <span className="break-all">{site.email}</span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phone}`}
                className="flex items-center gap-3 hover:text-brand-gold transition-colors cursor-pointer"
              >
                <Phone size={16} className="shrink-0" /> {site.phoneLabel}
              </a>
            </li>
            <li>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-brand-gold transition-colors cursor-pointer"
              >
                <MapPin size={16} className="shrink-0 mt-1" /> <span>{site.address}</span>
              </a>
            </li>
          </ul>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-brand-gold">
            Quick Links
          </h4>
          <ul className="space-y-4 text-sm text-white/60">
            {navigation.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className="hover:text-brand-gold transition-colors block transform hover:translate-x-1 duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="pt-8 border-t border-brand-gold/15 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-8 font-serif text-sm md:text-base font-normal leading-relaxed tracking-normal text-center md:text-left text-white/65"
      >
        <p>© 2026 Daham Ceylon Spice (PVT) LTD. All Rights Reserved.</p>
        <div className="flex shrink-0 items-center justify-center gap-3">
          <span>Developed by</span>
          <a
            href="https://www.facebook.com/share/1ChbmVignv/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Xlogica on Facebook (opens in a new tab)"
            className="inline-flex min-h-11 items-center rounded-sm px-1 transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          >
            {/* Frame the supplied wordmark; screen blending hides its grey backdrop. */}
            <span className="relative block w-20 aspect-[1665/590] overflow-hidden">
              <img
                src="/assets/branding/xlogica-logo.png"
                alt="Xlogica"
                width={2058}
                height={1920}
                loading="lazy"
                decoding="async"
                className="absolute left-[-10.21%] top-[-120.34%] w-[123.61%] max-w-none h-auto [filter:brightness(.6)_contrast(10)] mix-blend-screen"
              />
            </span>
          </a>
        </div>
      </motion.div>
    </div>
  </footer>
));

export default Footer;
