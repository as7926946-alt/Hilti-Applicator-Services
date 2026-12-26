import React, { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react';
import { GalleryItem } from '../../config/business';

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  currentIndex,
  isOpen,
  onClose,
  onNavigate
}) => {
  const currentItem = items[currentIndex];

  const handleNext = useCallback(() => {
    if (currentIndex < items.length - 1) {
      onNavigate(currentIndex + 1);
    } else {
      onNavigate(0); // Loop to start
    }
  }, [currentIndex, items.length, onNavigate]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1);
    } else {
      onNavigate(items.length - 1); // Loop to end
    }
  }, [currentIndex, items.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose, handleNext, handlePrev]);

  if (!isOpen || !currentItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-6"
    >
      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Close image modal"
        className="absolute top-4 right-4 z-50 p-2.5 text-white/80 hover:text-white bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700 transition-colors cursor-pointer"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev button */}
      <button
        onClick={handlePrev}
        aria-label="Previous image"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 text-white/80 hover:text-white bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next button */}
      <button
        onClick={handleNext}
        aria-label="Next image"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 text-white/80 hover:text-white bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700 transition-colors cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Image & Caption Container */}
      <div className="max-w-5xl w-full flex flex-col items-center">
        <div className="relative max-h-[75vh] w-full flex items-center justify-center overflow-hidden">
          <img
            src={currentItem.image}
            alt={currentItem.alt}
            className="max-h-[75vh] w-auto max-w-full object-contain shadow-2xl"
          />
        </div>

        {/* Caption Card */}
        <div className="w-full mt-4 bg-neutral-950 border border-neutral-800 p-4 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-2">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#E31E24] font-semibold">
                {currentItem.category}
              </span>
              <h4 className="text-base font-bold text-white">
                {currentItem.title}
              </h4>
            </div>
            <div className="text-xs text-neutral-400">
              {currentIndex + 1} of {items.length}
            </div>
          </div>
          <p className="text-xs text-neutral-300 mt-2">
            {currentItem.caption}
          </p>

          {currentItem.isDemonstration && (
            <div className="mt-3 pt-2 border-t border-neutral-800/80 flex items-center gap-2 text-[11px] text-amber-400">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>
                Demonstration Reference: This image represents the standard construction application method and does not claim completed work by this business.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
