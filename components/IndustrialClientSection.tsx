'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import type { SiteProduct } from '@/lib/products';

interface IndustrialClientSectionProps {
  products: SiteProduct[];
}

export default function IndustrialClientSection({ products }: IndustrialClientSectionProps) {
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
            <p className="eyebrow mb-5 text-accent-bright">Industrial & Agricultural Division</p>
            <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              SR Industrial Corp
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
              High-performance waterproofing solutions and premium agricultural produce — delivered
              with uncompromising standards.
            </p>
            <Link
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent mt-10"
            >
              Request a Quote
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
            <h2 className="font-display text-3xl text-ink md:text-5xl">Product portfolio</h2>
            <p className="mt-5 text-base leading-relaxed text-steel md:text-lg">
              Selected to meet industry demands, performance benchmarks, and quality expectations.
            </p>
          </motion.div>

          {products.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, idx) => (
                <motion.article
                  key={product._id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(idx * 0.05, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col overflow-hidden border border-line bg-white transition-shadow duration-300 hover:shadow-soft"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold text-ink">{product.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-steel">
                      {product.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <p className="border border-line bg-mist px-6 py-12 text-center text-steel">
              Products will be added shortly. Please check back soon.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
