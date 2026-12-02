"use client";

import SwiperCarousel from "@/components/SwiperCarousel";
import Image from "next/image";
import { A11y, Autoplay, Navigation } from "swiper/modules";

interface RestaurantImageSliderProps {
  images: string[];
  title: string;
}

const RestaurantImageSlider = ({
  images,
  title,
}: RestaurantImageSliderProps) => {
  const slides = images.filter((src) => src.trim().length > 0);
  const hasMultipleImages = slides.length > 1;

  if (slides.length === 0) return null;

  return (
    <div
      className="relative w-full min-w-0 room-card-2"
      role="region"
      aria-label={`${title} photos`}
    >
      <SwiperCarousel
        data={slides}
        slidesPerView={1}
        speed={1200}
        loop={hasMultipleImages}
        modules={[A11y, Autoplay, Navigation]}
        navigation={hasMultipleImages}
        autoplay={
          hasMultipleImages
            ? {
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        grabCursor={hasMultipleImages}
        className="w-full [&_.swiper-wrapper]:ease-in-out"
        renderSlide={(src) => (
          <div className="relative w-full aspect-[4/2.2]">
            <Image
              src={src}
              alt={title}
              fill
              sizes="(min-width: 1450px) 967px, (min-width: 768px) 67vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      />
      <div className="pointer-events-none absolute inset-2 border border-white z-10" />
    </div>
  );
};

export default RestaurantImageSlider;
