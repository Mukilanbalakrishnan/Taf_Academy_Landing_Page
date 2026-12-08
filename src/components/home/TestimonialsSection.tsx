import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';

const AUTO_CYCLE_MS = 5500;

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const previousIndexRef = useRef(currentIndex);
  const isInView = useInView(sectionRef, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const isPaused = isHovered || isFocused || isTouching;

  useEffect(() => {
    if (!isInView || isPaused || prefersReducedMotion || TESTIMONIALS.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((index) => (index + 1) % TESTIMONIALS.length);
    }, AUTO_CYCLE_MS);
    return () => clearInterval(timer);
  }, [isInView, isPaused, prefersReducedMotion, currentIndex]);

  useEffect(() => {
    if (previousIndexRef.current === currentIndex) return;
    previousIndexRef.current = currentIndex;
    if (typeof window === 'undefined' || window.innerWidth >= 768) return;
    cardRefs.current[currentIndex]?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [currentIndex, prefersReducedMotion]);

  const goTo = (index: number) => {
    setCurrentIndex((index + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const pauseOnFocus = () => setIsFocused(true);
  const resumeOnBlur = (event: React.FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocused(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-b from-white via-[#F8FAFD] to-white text-[#26344D] py-14 sm:py-16 px-4 sm:px-8 lg:px-12 border-b border-[#E5EAF2] relative overflow-hidden"
      aria-label="Testimonials from TAF IAS Academy rank holders"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={pauseOnFocus}
      onBlur={resumeOnBlur}
      onTouchStart={() => setIsTouching(true)}
      onTouchEnd={() => setIsTouching(false)}
    >
      <div className="w-full max-w-[1720px] mx-auto space-y-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto space-y-1"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#102A78]">
            <Quote className="w-4 h-4 text-[#E31B23]" />
            <span>Success Stories</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102A78] tracking-tight">
            Voices of Our Rank Holders
          </h2>
        </motion.div>

        <div
          className="grid grid-flow-col auto-cols-[minmax(280px,86%)] sm:auto-cols-[minmax(300px,48%)] xl:grid-flow-row xl:grid-cols-4 xl:auto-cols-auto gap-4 sm:gap-5 overflow-x-auto xl:overflow-visible snap-x snap-mandatory xl:snap-none pb-2 xl:pb-0"
          role="list"
          aria-label="Rank holder testimonials"
        >
          {TESTIMONIALS.map((testimonial, index) => {
            const isActive = currentIndex === index;

            return (
              <motion.article
                key={testimonial.id}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                role="listitem"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative flex min-h-[310px] snap-center flex-col rounded-2xl border bg-white p-5 text-left shadow-[0_12px_35px_-24px_rgba(16,42,120,0.42)] transition-[border-color,box-shadow,transform] duration-300 ${
                  isActive
                    ? 'border-[#102A78]/35 shadow-[0_18px_42px_-24px_rgba(16,42,120,0.4)]'
                    : 'border-[#E2E8F0] hover:-translate-y-1 hover:border-[#B9C9E2]'
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#E6B422]/50 bg-[#F4F7FC]">
                      <img
                        src={testimonial.photoUrl}
                        alt={testimonial.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-0.5 text-[#E6B422]" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }, (_, starIndex) => (
                          <Star key={starIndex} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                        {testimonial.exam}
                      </span>
                    </div>
                  </div>
                  <img
                    src="/images/taf-logo.png"
                    alt="TAF IAS Academy"
                    loading="lazy"
                    className="h-5 w-auto max-w-[70px] object-contain opacity-75"
                  />
                </div>

                <Quote
                  aria-hidden="true"
                  className="absolute right-4 top-[88px] h-9 w-9 text-[#102A78]/[0.07]"
                />
                <blockquote className="relative flex-1 border-t border-[#E5EAF2] pt-4 text-sm leading-relaxed text-[#334155]">
                  “{testimonial.quote}”
                </blockquote>

                <footer className="mt-4 border-t border-[#E5EAF2] pt-3">
                  <p className="text-sm font-bold text-[#102A78]">{testimonial.name}</p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    <span className="font-semibold text-[#DC2626]">{testimonial.post}</span>
                    <span className="text-[#64748B]"> · {testimonial.hometown}</span>
                  </p>
                </footer>
              </motion.article>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-4" aria-label="Testimonial navigation">
          <button
            type="button"
            onClick={() => goTo(currentIndex - 1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE5F2] bg-white text-[#102A78] shadow-sm transition-colors hover:bg-[#102A78] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A78]"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2" role="group" aria-label="Choose a testimonial">
            {TESTIMONIALS.map((testimonial, index) => (
              <button
                key={testimonial.id}
                type="button"
                onClick={() => goTo(index)}
                className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A78] ${
                  currentIndex === index ? 'w-7 bg-[#102A78]' : 'w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                }`}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={currentIndex === index ? 'true' : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goTo(currentIndex + 1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE5F2] bg-white text-[#102A78] shadow-sm transition-colors hover:bg-[#102A78] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A78]"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
