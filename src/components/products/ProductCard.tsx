import { productThumbnail, productSrcSet } from '../../utils/productImages';
import { whatsappInquiryUrl } from '../../config/site';
import { WhatsappIcon } from '../icons/WhatsappIcon';
import { memo, useRef, useState } from 'react';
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
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const ProductCard = memo(({ title, image, images, description, onViewImage }: ProductCardProps) => {
  const [showBack, setShowBack] = useState(false);
  const [loadBack, setLoadBack] = useState(false);
  const [backReady, setBackReady] = useState(false);
  const pointerType = useRef('');
  const front = images?.[0] ?? image;
  const back = images?.[1];
  const flipped = Boolean(back && showBack && backReady);
  const requestBack = (value: boolean) => {
    if (!back) return;
    if (value) setLoadBack(true);
    setShowBack(value);
  };
  const picture = (photo: string, isBack: boolean) => (
    <img
      src={productThumbnail(photo)}
      srcSet={productSrcSet(photo)}
      sizes="(min-width: 1280px) 360px, (min-width: 1024px) 30vw, (min-width: 640px) 44vw, 85vw"
      decoding="async"
      alt={`${title}${back ? (isBack ? ' — back of packet' : ' — front of packet') : ''}`}
      aria-hidden={isBack ? !flipped : flipped}
      className={`absolute inset-0 h-full w-full object-contain [backface-visibility:hidden] ${isBack ? '[transform:rotateY(180deg)]' : ''}`}
      loading={isBack ? 'eager' : 'lazy'}
      onLoad={isBack ? () => setBackReady(true) : undefined}
    />
  );

  return (
    <motion.article
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="group/product p-4 flex flex-col h-full"
    >
      <button
        type="button"
        disabled={!back}
        aria-label={back ? `Rotate ${title} to see the ${flipped ? 'front' : 'back'}` : title}
        aria-pressed={back ? flipped : undefined}
        className="relative mb-5 block aspect-square w-full [perspective:1000px] touch-pan-y rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold disabled:cursor-default"
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') requestBack(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') requestBack(false);
        }}
        onPointerDown={(event) => {
          pointerType.current = event.pointerType;
        }}
        onClick={(event) => {
          if (pointerType.current !== 'mouse' || event.detail === 0) requestBack(!showBack);
        }}
      >
        <span
          className="absolute inset-0 block transition-transform duration-500 motion-reduce:transition-none [transform-style:preserve-3d]"
          style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        >
          {picture(front, false)}
          {back && loadBack && picture(back, true)}
        </span>
      </button>
      {onViewImage && (
        <button
          type="button"
          onClick={() => onViewImage(flipped ? 1 : 0)}
          className="mb-5 py-2 text-sm text-brand-gold underline underline-offset-4 hover:text-brand-mustard"
        >
          View larger
        </button>
      )}
      <div className="px-2 pb-2 flex-grow flex flex-col">
        <h3 className="text-2xl font-serif font-bold mb-3 text-gray-900 dark:text-white group-hover/product:text-brand-gold group-focus-within/product:text-brand-gold transition-colors">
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
    </motion.article>
  );
});

export default ProductCard;
