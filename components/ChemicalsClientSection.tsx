'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import type { SiteProduct } from '@/lib/products';

interface ClientSectionProps {
  groupedProducts: Record<string, SiteProduct[]>;
}

export default function ChemicalsClientSection({ groupedProducts }: ClientSectionProps) {
  const categories = Object.entries(groupedProducts);

  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-32 pb-24 md:pt-40 md:pb-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        <div className="container-site relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="eyebrow mb-5 text-accent-bright">Industrial Chemicals Division</p>
            <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              SR Trade Vision
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
              Engineering reliable, high-performance chemical solutions for India&apos;s core
              industries — with decades of trusted expertise.
            </p>
            <Link
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent mt-10"
            >
              Inquire on WhatsApp
              <FaArrowRight className="h-3 w-3" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section id="products" className="section-pad">
        <div className="container-site">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14 max-w-2xl md:mb-20"
          >
            <p className="eyebrow mb-4">Catalogue</p>
            <h2 className="font-display text-3xl text-ink md:text-5xl">Chemicals by industry</h2>
            <p className="mt-5 text-base leading-relaxed text-steel md:text-lg">
              Purpose-built formulations for manufacturing sectors that demand consistency and
              proven performance.
            </p>
          </motion.div>

          {categories.length === 0 ? (
            <p className="border border-line bg-mist px-6 py-12 text-center text-steel">
              Products will appear here once connected to your catalogue.
            </p>
          ) : (
            <div className="space-y-20 md:space-y-28">
              {categories.map(([category, items], catIndex) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: Math.min(catIndex * 0.05, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div className="mb-8 flex items-end justify-between gap-4 border-b border-line pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        Category
                      </p>
                      <h3 className="mt-2 font-display text-2xl text-ink md:text-3xl">{category}</h3>
                    </div>
                    <span className="hidden text-sm text-steel sm:block">
                      {items.length} product{items.length === 1 ? '' : 's'}
                    </span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((product) => (
                      <article
                        key={product._id}
                        className="group flex flex-col overflow-hidden border border-line bg-white transition-shadow duration-300 hover:shadow-soft"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <h4 className="text-base font-semibold text-ink">{product.name}</h4>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-steel">
                            {product.description}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
