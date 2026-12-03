'use client';

import dynamic from 'next/dynamic';
import { motion, MotionValue } from 'framer-motion';
import { siteStats } from '@/lib/data';

const CountUpClient = dynamic(() => import('@/components/CountUpClient'), {
  ssr: false,
});

interface StatsSectionProps {
  statsRef: React.RefObject<HTMLElement | null>;
  backgroundY: MotionValue<string>;
}

export default function StatsSection({ statsRef, backgroundY }: StatsSectionProps) {
  return (
    <section
      ref={statsRef}
      className="relative overflow-hidden bg-ink py-24 text-white md:py-32"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ y: backgroundY }}
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </motion.div>

      <div className="container-site relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 max-w-xl md:mb-20"
        >
          <p className="eyebrow mb-4 text-accent-bright">Track Record</p>
          <h2 className="font-display text-4xl text-white md:text-5xl">By the numbers</h2>
          <p className="mt-4 text-base text-white/65 md:text-lg">
            A measured record of growth, reliability, and market presence.
          </p>
        </motion.div>

        <div className="grid gap-8 border-t border-white/15 pt-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15">
          {siteStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="md:px-10 first:md:pl-0 last:md:pr-0"
            >
              <p className="font-display text-5xl text-accent-bright md:text-6xl">
                <CountUpClient end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm font-medium tracking-wide text-white/70 md:text-base">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
