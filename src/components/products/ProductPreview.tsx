import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { Product } from '../../types/product';

interface ProductPreviewProps {
  selected: { product: Product; index: number } | null;
  onClose: () => void;
}

/** Native dialog provides focus trapping, Escape dismissal and focus restoration. */
export default function ProductPreview({ selected, onClose }: ProductPreviewProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = selected !== null;

  useEffect(() => {
    const element = dialog.current;
    if (!element || !isOpen) return;
    element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      element.close();
    };
  }, [isOpen]);

  const photo = selected
    ? (selected.product.images?.[selected.index] ?? selected.product.image)
    : '';

  return (
    <dialog
      ref={dialog}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
      aria-labelledby="product-preview-title"
      className="m-auto w-[min(94vw,960px)] max-h-[94dvh] overflow-auto rounded-2xl bg-brand-cream dark:bg-brand-dark text-brand-dark dark:text-white p-4 md:p-6 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {selected && (
        <>
          <div className="flex items-start justify-between gap-4 mb-4">
            <h2 id="product-preview-title" className="font-serif text-xl md:text-2xl">
              {selected.product.title}
            </h2>
            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label="Close product preview"
              className="p-2 rounded-full hover:bg-brand-gold/20"
            >
              <X size={24} />
            </button>
          </div>
          <img
            src={photo}
            alt={`${selected.product.title} — ${selected.index === 0 ? 'front' : 'back'}`}
            className="w-full h-[65dvh] object-contain"
            decoding="async"
          />
          <div className="flex justify-center mt-4">
            <a
              href={photo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-brand-gold underline underline-offset-4"
            >
              Open full resolution
            </a>
          </div>
        </>
      )}
    </dialog>
  );
}
