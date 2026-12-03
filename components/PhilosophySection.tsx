'use client';

import { motion } from 'framer-motion';

const pillars = [
  {
    title: 'Our Mission',
    body: 'To deliver world-class industrial and agricultural products that uplift businesses and enrich lives through uncompromised quality and service excellence.',
  },
  {
    title: 'Our Vision',
    body: 'To become a multi-industry leader recognized for innovation, transparency, and long-term value creation across India and beyond.',
  },
  {
    title: 'Core Values',
    body: 'Trust, discipline, ethics, customer satisfaction, innovation, and an unwavering commitment to quality — the foundation of everything we do.',
  },
];

export default function PhilosophySection() {
  return (
    <div className="mb-24 lg:mb-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 max-w-2xl md:mb-16"
      >
        <p className="eyebrow mb-4">Philosophy</p>
        <h3 className="font-display text-3xl text-ink md:text-4xl lg:text-5xl">
          Identity & principles
        </h3>
      </motion.div>

      <div className="grid gap-px bg-line md:grid-cols-3">
        {pillars.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.55,
              delay: index * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="bg-white p-8 md:p-10"
          >
            <span className="font-display text-4xl text-accent/40">0{index + 1}</span>
            <h4 className="mt-6 text-xl font-semibold text-ink">{item.title}</h4>
            <p className="mt-4 text-sm leading-relaxed text-steel md:text-base">{item.body}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
