import { motion } from 'motion/react';
import InquiryForm from './InquiryForm';
import { site } from '../../config/site';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactSection({ page = false }: { page?: boolean }) {
  const Container = page ? 'main' : 'section';

  return (
    <Container
      className={`${page ? 'py-32 min-h-screen flex items-center' : 'py-24'} px-6 bg-brand-cream text-brand-dark relative overflow-hidden`}
    >
      <div className="absolute inset-0 opacity-10">
        <img
          src="/assets/images/optimized/background-1920.webp"
          srcSet="/assets/images/optimized/background-960.webp 960w, /assets/images/optimized/background-1920.webp 1920w"
          sizes="100vw"
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h2 className="text-4xl md:text-7xl font-serif mb-8 leading-tight">
              Partner with the Soul of Ceylon
            </h2>
            <p className="text-muted text-lg mb-10 max-w-lg">
              For global B2B partnerships and bulk export inquiries, please provide your details and
              our export relations team will reach out within 24 hours.
            </p>
            <div className="flex flex-col gap-6">
              <motion.a
                href={`mailto:${site.email}`}
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
                  <Mail className="text-brand-gold w-5 h-5" />
                </div>
                <span className="text-sm font-medium tracking-normal break-all">{site.email}</span>
              </motion.a>
              <motion.a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
                  <Phone className="text-brand-gold w-5 h-5" />
                </div>
                <span className="text-sm font-medium tracking-normal">
                  Join our WhatsApp channel
                </span>
              </motion.a>
              <motion.a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
                  <MapPin className="text-brand-gold w-5 h-5" />
                </div>
                <span className="text-sm font-medium tracking-normal leading-relaxed">
                  {site.address}
                </span>
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="bg-brand-dark/5 backdrop-blur-xl p-8 md:p-12 border border-brand-dark/10 rounded-xl shadow-2xl relative"
          >
            <h3 className="text-2xl font-serif mb-8">Inquiries</h3>

            <InquiryForm />
          </motion.div>
        </div>
      </div>
    </Container>
  );
}
