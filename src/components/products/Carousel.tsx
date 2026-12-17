import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useInView, useReducedMotion } from 'motion/react';
import ProductCard from './ProductCard';
import type { Product } from '../../types/product';

export default function Carousel({ items }: { items: Product[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [itemsPerView, setItemsPerView] = useState(1);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container, { amount: 0.2 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const resize = () =>
      setItemsPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    const visibility = () => setPageVisible(!document.hidden);
    resize();
    visibility();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  const canSlide = items.length > itemsPerView;
  const maxIndex = canSlide ? items.length - 1 : 0;
  const visibleIndex = canSlide ? Math.min(currentIndex, items.length) : 0;
  const activeIndex = visibleIndex % (items.length || 1);
  // Trailing copies let the last product move left into the first without rewinding.
  const slides = canSlide ? [...items, ...items.slice(0, itemsPerView)] : items;

  useEffect(() => {
    if (animate) return;
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setAnimate(true));
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [animate]);
  const playing = !paused && !reducedMotion;

  useEffect(() => {
    if (!playing || focused || !pageVisible || !inView || maxIndex === 0) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((index) => Math.min(index + 1, items.length));
    }, 2000);
    return () => window.clearInterval(timer);
  }, [playing, focused, pageVisible, inView, maxIndex, items.length]);

  return (
    <div
      ref={container}
      role="region"
      aria-roledescription="carousel"
      aria-label="Spice collection"
      className="relative w-full group/carousel"
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="overflow-hidden w-full relative px-2 sm:px-12">
        <div
          className={`flex ${animate ? 'transition-transform duration-500 ease-out motion-reduce:transition-none' : ''}`}
          onTransitionEnd={(event) => {
            if (
              event.target === event.currentTarget &&
              event.propertyName === 'transform' &&
              visibleIndex === items.length
            ) {
              setAnimate(false);
              setCurrentIndex(0);
            }
          }}
          style={{ transform: `translateX(-${visibleIndex * (100 / itemsPerView)}%)` }}
        >
          {slides.map((product, index) => {
            const visible = index >= visibleIndex && index < visibleIndex + itemsPerView;
            const nearby = index >= visibleIndex - 1 && index <= visibleIndex + itemsPerView;
            return (
              <div
                key={`${product.id}-${index}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${(index % items.length) + 1} of ${items.length}`}
                aria-hidden={!visible}
                inert={!visible}
                className="shrink-0 px-2 sm:px-4"
                style={{ width: `${100 / itemsPerView}%` }}
              >
                {nearby && <ProductCard {...product} />}
              </div>
            );
          })}
        </div>
      </div>
      <button
        type="button"
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/80 dark:bg-brand-dark/80 text-brand-dark dark:text-white shadow-md hover:bg-white dark:hover:bg-brand-dark transition-colors disabled:opacity-30"
        onClick={() => setCurrentIndex(activeIndex === 0 ? maxIndex : activeIndex - 1)}
        disabled={maxIndex === 0}
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        type="button"
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/80 dark:bg-brand-dark/80 text-brand-dark dark:text-white shadow-md hover:bg-white dark:hover:bg-brand-dark transition-colors disabled:opacity-30"
        onClick={() =>
          setCurrentIndex(
            reducedMotion
              ? (activeIndex + 1) % items.length
              : Math.min(visibleIndex + 1, items.length),
          )
        }
        disabled={maxIndex === 0}
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>
      <div className="flex flex-wrap items-center justify-center gap-1 mt-8">
        {Array.from({ length: maxIndex + 1 }, (_, index) => (
          <button
            type="button"
            key={index}
            onClick={() => setCurrentIndex(index)}
            className="flex h-9 min-w-7 items-center justify-center px-1"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeIndex ? 'true' : undefined}
          >
            <span
              className={`block h-1 rounded-full ${index === activeIndex ? 'w-6 bg-brand-gold' : 'w-3 bg-brand-dark/20 dark:bg-white/20'}`}
            />
          </button>
        ))}
        {!reducedMotion && maxIndex > 0 && (
          <button
            type="button"
            className="ml-2 rounded-full p-2 text-brand-dark dark:text-white hover:bg-brand-gold/20"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? 'Play carousel' : 'Pause carousel'}
          >
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}
