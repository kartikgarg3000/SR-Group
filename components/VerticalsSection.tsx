'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaBoxOpen,
  FaBug,
  FaCapsules,
  FaPaintBrush,
  FaScroll,
  FaTree,
} from 'react-icons/fa';

const verticals = [
  {
    href: '/chemicals',
    title: 'SR Trade Vision',
    description:
      'Premium industrial oils, chemicals, and machinery for core manufacturing sectors — with uncompromised quality.',
    accent: 'border-t-ink',
    items: [
      { icon: FaPaintBrush, label: 'Paint Industry' },
      { icon: FaCapsules, label: 'Pharma Industry' },
      { icon: FaScroll, label: 'Paper Industry' },
      { icon: FaBug, label: 'Pesticides Industry' },
    ],
  },
  {
    href: '/industrial',
    title: 'SR Industrial Corp',
    description:
      'Authorized C&F agent for waterproofing solutions and a leading distributor of premium dry fruits.',
    accent: 'border-t-accent',
    items: [
      { icon: FaBoxOpen, label: 'Sealan Blocks' },
      { icon: FaTree, label: 'Almonds & Cashews' },
      { icon: FaTree, label: 'Walnuts & Pistachios' },
      { icon: FaTree, label: 'Raisins & RCN' },
    ],
  },
];

export default function VerticalsSection() {
  return (
    <div className="mb-24 lg:mb-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 max-w-2xl md:mb-16"
      >
        <p className="eyebrow mb-4">Businesses</p>
        <h3 className="font-display text-3xl text-ink md:text-4xl lg:text-5xl">
          Our business verticals
        </h3>
        <p className="mt-5 text-base leading-relaxed text-steel md:text-lg">
          Diversified solutions across industries with an unwavering commitment to excellence.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {verticals.map((vertical, index) => (
          <motion.article
            key={vertical.href}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`group border border-line border-t-4 bg-white p-8 transition-shadow duration-300 hover:shadow-soft md:p-10 ${vertical.accent}`}
          >
            <h4 className="font-display text-2xl text-ink md:text-3xl">{vertical.title}</h4>
            <p className="mt-4 text-sm leading-relaxed text-steel md:text-base">
              {vertical.description}
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {vertical.items.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-3 border border-line bg-mist/50 px-4 py-3 text-sm font-medium text-ink"
                >
                  <item.icon className="h-4 w-4 flex-shrink-0 text-accent" />
                  {item.label}
                </li>
              ))}
            </ul>

            <Link
              href={vertical.href}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-ink transition-colors hover:text-accent"
            >
              Explore
              <FaArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
