import React from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  currentIndex: number;
  onNext: () => void;
  onPrevious: () => void;
  projectTitle: string;
}

const ImageGalleryModal: React.FC<ImageGalleryModalProps> = ({
  isOpen,
  onClose,
  images,
  currentIndex,
  onNext,
  onPrevious,
  projectTitle
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 backdrop-blur-sm">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all duration-200 z-10"
      >
        <X size={24} />
      </button>

      <button
        onClick={onPrevious}
        className="absolute left-4 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={images.length <= 1}
      >
        <ChevronLeft size={32} />
      </button>

      <button
        onClick={onNext}
        className="absolute right-4 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={images.length <= 1}
      >
        <ChevronRight size={32} />
      </button>

      <div className="max-w-5xl w-full mx-4">
        <img
          src={images[currentIndex]}
          alt={`${projectTitle} - Image ${currentIndex + 1}`}
          className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
        />

        <div className="text-center mt-6">
          <p className="text-white text-lg font-medium mb-2">{projectTitle}</p>
          <p className="text-gray-400">
            Image {currentIndex + 1} of {images.length}
          </p>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-200 ${
              index === currentIndex ? 'w-8 bg-primary-400' : 'w-2 bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageGalleryModal;
