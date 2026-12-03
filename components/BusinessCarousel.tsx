'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { carouselSlides } from '@/lib/data';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export default function BusinessCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        slidesPerView={1}
        loop
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        autoplay={{
          delay: 6500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          clickable: true,
          renderBullet: (_index, className) =>
            `<span class="${className} !mx-1 !h-1 !w-8 !rounded-none !bg-white/35 !opacity-100 transition-all duration-500"></span>`,
        }}
        onSlideChange={(swiper) => setCurrentIndex(swiper.realIndex)}
        className="h-full"
      >
        {carouselSlides.map((slide, index) => (
          <SwiperSlide key={slide.title} className="relative h-full">
            <div className="absolute inset-0">
              <motion.div
                className="absolute inset-0"
                initial={false}
                animate={{ scale: currentIndex === index ? 1.04 : 1.1 }}
                transition={{ duration: 7, ease: 'easeOut' }}
              >
                <Image
                  src={slide.img}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  quality={90}
                  sizes="100vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="hero-overlay absolute inset-0" />
            </div>

            <div className="relative z-10 flex h-full items-end pb-28 pt-28 md:items-center md:pb-0">
              <div className="container-site w-full">
                <div className="max-w-2xl text-white">
                  <motion.p
                    key={`eyebrow-${currentIndex}-${index}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={
                      currentIndex === index
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 16 }
                    }
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="eyebrow mb-5 text-accent-bright"
                  >
                    Excellence Since 1983
                  </motion.p>

                  <motion.h1
                    key={`title-${currentIndex}-${index}`}
                    initial={{ opacity: 0, y: 28 }}
                    animate={
                      currentIndex === index
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 28 }
                    }
                    transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-4xl leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl"
                  >
                    {slide.title}
                  </motion.h1>

                  <motion.p
                    key={`sub-${currentIndex}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      currentIndex === index
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 20 }
                    }
                    transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
                  >
                    {slide.subtitle}
                  </motion.p>

                  <motion.div
                    key={`cta-${currentIndex}-${index}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={
                      currentIndex === index
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 16 }
                    }
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-10 flex flex-wrap gap-3"
                  >
                    {slide.isWelcome ? (
                      <>
                        <Link href="#about" className="btn-accent">
                          Discover More
                        </Link>
                        <Link href="#contact" className="btn-ghost">
                          Contact Us
                        </Link>
                      </>
                    ) : (
                      <Link href={slide.href} className="btn-accent">
                        Explore Products
                      </Link>
                    )}
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <a
        href="#about"
        className="absolute bottom-10 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 transition-colors hover:text-white md:flex"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="block h-8 w-px bg-gradient-to-b from-white to-transparent"
        />
      </a>

      <div className="absolute bottom-0 left-0 right-0 z-20 h-0.5 bg-white/10">
        <motion.div
          className="h-full bg-accent-bright"
          animate={{
            width: `${((currentIndex + 1) / carouselSlides.length) * 100}%`,
          }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </section>
  );
}
