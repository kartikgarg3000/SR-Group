'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ContactSection() {
  return (
    <section id="contact" className="section-pad scroll-mt-24 bg-mist">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl border border-line bg-white px-8 py-14 text-center md:px-16 md:py-20"
        >
          <p className="eyebrow mb-5">Contact</p>
          <h2 className="font-display text-4xl text-ink md:text-5xl lg:text-6xl">
            Let&apos;s build together
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-steel md:text-lg">
            Looking to place an order, collaborate, or discuss partnerships? Our team is ready to
            help you move forward with clarity and confidence.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="mailto:contact@srgroup.com" className="btn-primary">
              Email Us
            </Link>
            <Link href="tel:+911234567890" className="inline-flex items-center justify-center gap-2 border border-line bg-transparent px-7 py-3.5 text-sm font-semibold tracking-wide text-ink transition-colors duration-300 hover:bg-mist">
              Call Now
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
