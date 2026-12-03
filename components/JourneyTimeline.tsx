'use client';

import { motion } from 'framer-motion';

const milestones = [
  {
    year: '1983',
    title: 'The Foundation',
    body: 'SR Trade Vision launches as a supplier of industrial oils & chemicals across North India.',
  },
  {
    year: '2021',
    title: 'Diversification',
    body: 'SR Industrial Corp expands into waterproofing solutions & premium dry fruits.',
  },
  {
    year: 'Today',
    title: 'Market Presence',
    body: 'A trusted diversified group delivering excellence across multiple industries.',
  },
];

export default function JourneyTimeline() {
  return (
    <div className="mb-24 grid gap-14 lg:mb-32 lg:grid-cols-5 lg:gap-16">
      <motion.div
        className="lg:col-span-3"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="eyebrow mb-4">History</p>
        <h3 className="font-display text-3xl text-ink md:text-4xl">Our Journey</h3>
        <p className="mt-6 text-base leading-relaxed text-steel md:text-lg">
          Established in <span className="font-semibold text-ink">1983</span>, SR Group began with
          SR Trade Vision — supplying high-quality industrial oils and chemicals. Consistency,
          integrity, and customer-centric service earned the trust of manufacturers across North
          India.
        </p>
        <p className="mt-4 text-base leading-relaxed text-steel md:text-lg">
          In <span className="font-semibold text-ink">2021</span>, the group expanded with SR
          Industrial Corp, adding waterproofing solutions and premium agricultural products. Today
          SR Group stands as a diversified enterprise built on innovation, ethics, and excellence.
        </p>
      </motion.div>

      <motion.ol
        className="relative space-y-8 border-l border-line pl-8 lg:col-span-2"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        {milestones.map((item) => (
          <li key={item.year} className="relative">
            <span className="absolute -left-[2.4rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-paper" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {item.year}
            </p>
            <h4 className="mt-2 text-lg font-semibold text-ink">{item.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-steel md:text-base">{item.body}</p>
          </li>
        ))}
      </motion.ol>
    </div>
  );
}
