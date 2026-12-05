import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ImageLightboxProps {
  images: { src: string; alt: string }[];
  currentIndex: number;
  onClose: () => void;
}

const ImageLightbox = ({ images, currentIndex, onClose }: ImageLightboxProps) => {
  const [activeIndex, setActiveIndex] = useState(currentIndex);

  useEffect(() => {
    setActiveIndex(currentIndex);
  }, [currentIndex]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const handlePrevious = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrevious();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [handleNext, handlePrevious, onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in p-4 sm:p-8"
      onClick={handleBackdropClick}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 p-2 sm:p-3 rounded-full bg-black/60 border border-accent/40 text-white hover:bg-accent hover:text-black transition-all duration-300 hover:scale-110 shadow-[0_0_20px_rgba(231,201,111,0.3)]"
        aria-label="Close"
      >
        <X size={20} className="sm:w-6 sm:h-6" />
      </button>

      {/* Previous Button */}
      {images.length > 1 && (
        <button
          onClick={handlePrevious}
          className="absolute left-2 sm:left-4 z-50 p-2 sm:p-3 rounded-full bg-black/60 border border-accent/40 text-white hover:bg-accent hover:text-black transition-all duration-300 hover:scale-110 shadow-[0_0_20px_rgba(231,201,111,0.3)]"
          aria-label="Previous image"
        >
          <ChevronLeft size={24} className="sm:w-8 sm:h-8" />
        </button>
      )}

      {/* Image Container - Large view with navigation */}
      <div className="relative max-w-5xl w-full animate-scale-in px-12 sm:px-16">
        <div className="relative rounded-xl overflow-hidden border-2 border-accent/30 shadow-[0_0_50px_rgba(231,201,111,0.3)]">
          <img
            src={images[activeIndex].src}
            alt={images[activeIndex].alt}
            className="w-full h-auto object-contain max-h-[75vh] sm:max-h-[85vh]"
          />
          
          {/* Gradient overlay at bottom with image info */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 sm:p-6">
            <p className="text-white/95 font-body text-center text-sm sm:text-base font-medium">
              {images[activeIndex].alt}
            </p>
            {images.length > 1 && (
              <p className="text-accent font-display text-center text-xs sm:text-sm mt-2">
                {activeIndex + 1} / {images.length}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Next Button */}
      {images.length > 1 && (
        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-4 z-50 p-2 sm:p-3 rounded-full bg-black/60 border border-accent/40 text-white hover:bg-accent hover:text-black transition-all duration-300 hover:scale-110 shadow-[0_0_20px_rgba(231,201,111,0.3)]"
          aria-label="Next image"
        >
          <ChevronRight size={24} className="sm:w-8 sm:h-8" />
        </button>
      )}
    </div>
  );
};

export default ImageLightbox;
