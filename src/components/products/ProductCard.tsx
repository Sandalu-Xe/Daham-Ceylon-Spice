import { productThumbnail, productSrcSet } from '../../utils/productImages';
import { whatsappInquiryUrl } from '../../config/site';
import { WhatsappIcon } from '../icons/WhatsappIcon';
import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, type Variants } from 'motion/react';

interface ProductCardProps {
  title: string;
  image: string;
  images?: string[];
  description: string;
  onViewImage?: (index: number) => void;
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const ProductCard = memo(({ title, image, images, description, onViewImage }: ProductCardProps) => {
  const [activeImage, setActiveImage] = useState(0);
  const photos = images?.length ? images : [image];
  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="group p-4 flex flex-col h-full"
    >
      <div
        className="relative aspect-square overflow-hidden mb-5"
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse' && photos.length > 1) setActiveImage(1);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') setActiveImage(0);
        }}
      >
        {photos.map((photo, index) => (
          <img
            key={photo}
            src={productThumbnail(photo)}
            srcSet={productSrcSet(photo)}
            sizes="(min-width: 1280px) 380px, (min-width: 640px) 45vw, 90vw"
            decoding="async"
            alt={`${title}${photos.length > 1 ? (index === 0 ? ' — front of packet' : ' — back of packet') : ''}`}
            aria-hidden={index !== activeImage}
            className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-300 motion-reduce:transition-none ${index === activeImage ? 'opacity-100' : 'opacity-0'}`}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ))}
      </div>
      {onViewImage && (
        <button
          type="button"
          onClick={() => onViewImage(activeImage)}
          className="mb-5 py-2 text-sm text-brand-gold underline underline-offset-4 hover:text-brand-mustard"
        >
          View larger
        </button>
      )}
      <div className="px-2 pb-2 flex-grow flex flex-col">
        <h3 className="text-2xl font-serif font-bold mb-3 text-gray-900 dark:text-white group-hover:text-brand-gold transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-8 flex-grow">
          {description}
        </p>
        <div className="flex flex-col gap-3 mt-auto">
          <a
            href={whatsappInquiryUrl(title)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 bg-brand-gold text-brand-dark text-[11px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brand-mustard transition-colors rounded-xl shadow-sm hover:shadow-md"
          >
            <WhatsappIcon size={16} /> Whatsapp for Quote
          </a>
          <Link
            to="/contact"
            className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 hover:text-brand-gold dark:hover:text-brand-gold transition-colors text-center block mt-2"
          >
            Inquire for Bulk
          </Link>
        </div>
      </div>
    </motion.div>
  );
});

export default ProductCard;
