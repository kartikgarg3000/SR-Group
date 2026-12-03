'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section id="about" className="section-pad scroll-mt-24">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="eyebrow mb-5">Our Story</p>
          <h2 className="font-display text-4xl leading-tight text-ink md:text-5xl lg:text-6xl">
            Pioneering excellence
            <span className="mt-2 block text-steel">for over 40 years</span>
          </h2>
          <p className="mt-8 text-base leading-relaxed text-steel md:text-lg">
            From industrial innovation to premium agricultural excellence — our journey reflects
            growth, integrity, and an unwavering commitment to industries and communities across
            North India.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
