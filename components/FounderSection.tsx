'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function FounderSection() {
  return (
    <motion.section
      className="mb-24 grid items-center gap-10 border border-line bg-white p-8 md:mb-32 md:grid-cols-[280px_1fr] md:gap-14 md:p-12 lg:grid-cols-[320px_1fr]"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative mx-auto flex aspect-square w-full max-w-[280px] items-end overflow-hidden bg-navy p-6 md:max-w-none">
        {/* Replace with /images/founder.jpg when available */}
        <Image
          src="/images/logo.jpg"
          alt="Founder Late Shri Sitaram Aggarwal"
          fill
          sizes="320px"
          className="object-cover opacity-40"
        />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-bright">
            Founder
          </p>
          <p className="mt-2 font-display text-2xl text-white">Sitaram Aggarwal</p>
        </div>
      </div>

      <div>
        <p className="eyebrow mb-4">Founder</p>
        <h3 className="font-display text-3xl text-ink md:text-4xl">
          Late Shri Sitaram Aggarwal
        </h3>
        <p className="mt-6 text-base leading-relaxed text-steel md:text-lg">
          A visionary entrepreneur whose principles laid the foundation of SR Group.
        </p>
        <p className="mt-4 text-base leading-relaxed text-steel md:text-lg">
          With deep-rooted values of honesty, commitment, and service, he built an organization that
          prioritizes <span className="font-semibold text-ink">trust over transactions</span> and{' '}
          <span className="font-semibold text-ink">relationships over revenue</span>.
        </p>
        <p className="mt-4 text-base leading-relaxed text-steel md:text-lg">
          His legacy lives on through our culture — where quality is non-negotiable, innovation is
          continuous, and customer satisfaction is the ultimate goal.
        </p>
      </div>
    </motion.section>
  );
}
