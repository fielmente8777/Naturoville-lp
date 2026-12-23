"use client";

import { useState } from "react";
import { TestimonialsTypes } from "@/@types/types";
import { SectionWithContainer, SwiperCarousel } from "@/components";
import { RatingIcon } from "@/utils/icons";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";

type ReviewCardProps = TestimonialsTypes["reviews"][number];

const ReviewCard: React.FC<ReviewCardProps> = ({ author, review }) => {
  const [expanded, setExpanded] = useState(false);
  const text = review.trim();
  const canExpand = text.length > 250;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-secondary/25 bg-[#064033] p-6 text-bg1 shadow-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:border-secondary/70 hover:shadow-2xl focus-within:border-secondary/70 sm:p-7">
      <div
        className="mb-4 flex items-center gap-1 [&_path]:fill-secondary"
        aria-label="5 out of 5 stars"
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <RatingIcon key={index} />
        ))}
      </div>
      <div className="flex-1">
        {/* Same height open or closed: the full review scrolls inside the card */}
        <p
          className={`h-36 whitespace-pre-line text-sm leading-6 text-bg1/90 md:h-42 md:text-base md:leading-7 ${
            expanded
              ? "overflow-y-auto overscroll-contain pr-2 [scrollbar-color:rgba(255,255,255,0.3)_transparent] [scrollbar-width:thin]"
              : "line-clamp-6"
          }`}
        >
          “{text}”
        </p>
        {canExpand && (
          <button
            type="button"
            onClick={() => setExpanded((current) => !current)}
            aria-expanded={expanded}
            className="mt-2 self-start text-sm font-semibold text-secondary underline-offset-4 transition-colors hover:text-bg1 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
          >
            {expanded ? "Read less" : "Read more"}
          </button>
        )}
      </div>
      <div className="mt-6 border-t border-secondary/25 pt-4">
        <p className="font-serif text-lg text-bg1">{author}</p>
      </div>
    </article>
  );
};

const Testimonials: React.FC<TestimonialsTypes> = ({
  tagline,
  title,
  subtitle,
  reviews,
}) => {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [activeReview, setActiveReview] = useState(0);
  const displayReviews =
    reviews.length > 0 && reviews.length < 6
      ? [...reviews, ...reviews]
      : reviews;

  return (
    <SectionWithContainer sectionClassName="bg-primary">
      <div className="w-full">
        <div className="mb-6 flex flex-col items-center text-center md:mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-secondary md:text-sm">
            {tagline}
          </p>
          <h2 className="mt-3 font-serif text-2xl uppercase tracking-wide text-bg1 md:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mt-2 text-lg italic text-bg1 md:text-2xl">
            {subtitle}
          </p>
        </div>

        <SwiperCarousel
          data={displayReviews}
          modules={[Autoplay]}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          onSwiper={setSwiper}
          onSlideChange={(instance) =>
            setActiveReview(instance.realIndex % reviews.length)
          }
          loop={displayReviews.length > 3}
          slidesPerView={1}
          slidesPerGroup={1}
          spaceBetween={20}
          speed={700}
          className="w-full px-1! pb-5! pt-4!"
          swiperSlideClassName="h-auto! pb-2 pt-1"
          breakpoints={{
            640: { slidesPerView: 1.5, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 28 },
          }}
          renderSlide={(review) => <ReviewCard {...review} />}
        />

        {reviews.length > 0 && (
          <div className="mt-8 flex items-center justify-center gap-6 text-secondary">
            <button
              type="button"
              onClick={() => swiper?.slidePrev()}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-secondary/50 text-2xl transition-colors hover:bg-secondary hover:text-primary"
            >
              ‹
            </button>
            <p className="min-w-16 text-center text-sm tracking-widest">
              {activeReview + 1} / {reviews.length}
            </p>
            <button
              type="button"
              onClick={() => swiper?.slideNext()}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-secondary/50 text-2xl transition-colors hover:bg-secondary hover:text-primary"
            >
              ›
            </button>
          </div>
        )}
      </div>
    </SectionWithContainer>
  );
};

export default Testimonials;

{
  /* <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
  <div className="flex flex-col md:gap-7 gap-6 max-w-lg">
    <div className="md:space-y-4 space-y-2">
      <h2 className="text-dark text-lg max-md:text-center">{title}</h2>
      <h3 className="md:text-5xl text-2xl text-primary abhayaLibre max-md:text-center">
        {description}
      </h3>
    </div>
    <div className="w-full max-w-[80px] relative aspect-square max-md:mx-auto">
      <Image src="/quote.png" alt="quote" fill className="object-contain" />
    </div>
    <div className="common">
      <SwiperCarousel
        data={cards}
        slidesPerView={1}
        spaceBetween={24}
        loop={true}
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true, el: ".pagination_2" }}
        className="w-full"
        renderSlide={(card) => <TestimonialCard {...card} />}
      />
      <div className="flex justify-center mt-4 pagination_2"></div>
    </div>
  </div>
  <div className="max-w-[518px] w-full bg-bg1 p-6 flex flex-col gap-4 border rounded-lg border-primary box-shadow">
    <h2 className="text-primary text-[1.75rem]/[2.25rem] abhayaLibre">
      Path to better stays!
    </h2>
    <Form />
  </div>
</div>; */
}
