"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";

interface ImageSliderProps {
  images?: string[];
  title?: string;
}

export const ImageSlider = ({ images = [], title = "" }: ImageSliderProps) => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full aspect-video overflow-hidden rounded-t-2xl flex items-center justify-center p-4">
      {images.length > 0 ? (
        <>
          <Image
            src={images[currentIndex]}
            alt={`${title} ${t("common.image")} ${currentIndex + 1}`}
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover transition-all duration-500"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent z-10 pointer-events-none" />

          {/* Title */}
          <div className="absolute bottom-6 left-6 right-16 z-20">
            <h3 className="text-xl md:text-3xl font-bold text-white mb-2">
              {title}
            </h3>
          </div>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute top-1/2 left-4 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute top-1/2 right-4 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </>
      ) : (
        /* Fallback when no images — show a clean placeholder */
        <div className="w-full h-full bg-gray-100 dark:bg-gray-800 rounded-t-2xl flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mb-4">
            <span className="text-2xl">📷</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            No images available
          </p>
        </div>
      )}
    </div>
  );
};
