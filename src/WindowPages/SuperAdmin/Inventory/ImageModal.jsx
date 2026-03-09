import React, { useEffect, useState } from 'react'
import Dialog from '../../../components/DeshBoardComponents/common/Dialog'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const ImageModal = ({ isOpen, onClose, images, initialIndex = 0, productName }) => {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);

    // Reset current index when modal opens with new images
    useEffect(() => {
        setCurrentIndex(initialIndex);
    }, [initialIndex, isOpen]);

    const handlePrevious = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
    };

    const handleNext = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
    };

    const handleKeyDown = (e) => {
        if (e.key === 'ArrowLeft') {
            handlePrevious(e);
        } else if (e.key === 'ArrowRight') {
            handleNext(e);
        } else if (e.key === 'Escape') {
            onClose();
        }
    };

    useEffect(() => {
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, currentIndex]);

    if (!images || images.length === 0) return null;

    const footer = (
        <div className="flex justify-between items-center w-full">
            <div className="text-sm text-gray-600">
                {currentIndex + 1} / {images.length} • {productName}
            </div>
            <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
                Close
            </button>
        </div>
    );

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title={productName || 'Product Image'}
            size="xl"
            footer={footer}
            showCloseButton={false}
        >
            <div className="relative flex items-center justify-center min-h-[60vh]">
                {/* Main Image */}
                <div className="relative w-full h-full flex items-center justify-center">
                    <img
                        src={images[currentIndex]}
                        alt={`${productName || 'Product'} - Image ${currentIndex + 1}`}
                        className="max-w-full max-h-[60vh] object-contain rounded-lg"
                    />
                </div>

                {/* Navigation Buttons */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={handlePrevious}
                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 shadow-lg transition-all hover:scale-110"
                            aria-label="Previous image"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={handleNext}
                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 shadow-lg transition-all hover:scale-110"
                            aria-label="Next image"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </>
                )}

                {/* Close button inside modal (alternative) */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 shadow-lg transition-all hover:scale-110 lg:hidden"
                    aria-label="Close"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Thumbnail Preview */}
            {images.length > 1 && (
                <div className="flex justify-center gap-2 mt-4 overflow-x-auto py-2 px-4">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${currentIndex === index
                                ? 'border-green-500 scale-110 shadow-md'
                                : 'border-gray-200 hover:border-gray-400'
                                }`}
                        >
                            <img
                                src={image}
                                alt={`Thumbnail ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </Dialog>
    );
};

export default ImageModal;