'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { navLinks } from '@/lib/data';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const { scrollY } = useScroll();

  const isHome = pathname === '/';
  const solid = scrolled || menuOpen || !isHome;

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navText = solid
    ? 'text-ink/80 hover:text-ink'
    : 'text-white/85 hover:text-white';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? 'border-b border-line/80 bg-paper/90 shadow-soft backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between md:h-20">
        <Link href="/" className="relative z-10 flex-shrink-0" aria-label="SR Group home">
          <Image
            src="/images/logo.jpg"
            alt="SR Group"
            width={140}
            height={48}
            priority
            className={`h-11 w-auto transition-all duration-300 md:h-12 ${
              solid ? '' : 'brightness-110 drop-shadow-md'
            }`}
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) =>
            link.subLinks ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(true)}
                onMouseLeave={() => setOpenDropdown(false)}
              >
                <button
                  type="button"
                  className={`flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold tracking-wide transition-colors ${navText}`}
                  aria-expanded={openDropdown}
                  aria-haspopup="true"
                >
                  {link.label}
                  <FaChevronDown
                    className={`h-2.5 w-2.5 transition-transform duration-300 ${
                      openDropdown ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 pt-3"
                    >
                      <div className="overflow-hidden border border-line bg-white shadow-lift">
                        <div className="h-0.5 bg-accent-bright" />
                        {link.subLinks.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block border-b border-line/70 px-5 py-3.5 text-sm font-medium text-ink/80 transition-colors last:border-b-0 hover:bg-mist hover:text-ink"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href || '#'}
                className={`px-4 py-2 text-[13px] font-semibold tracking-wide transition-colors ${navText}`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/#contact"
            className={`px-6 py-2.5 text-[13px] font-semibold tracking-wide transition-colors duration-300 ${
              solid
                ? 'bg-ink text-white hover:bg-navy'
                : 'bg-white text-ink hover:bg-mist'
            }`}
          >
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className={`relative z-10 flex h-11 w-11 items-center justify-center md:hidden ${
            solid ? 'text-ink' : 'text-white'
          }`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-0.5 w-full origin-center bg-current transition-transform duration-300 ${
                menuOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`h-0.5 w-full bg-current transition-opacity duration-200 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`h-0.5 w-full origin-center bg-current transition-transform duration-300 ${
                menuOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line bg-paper md:hidden"
          >
            <nav className="container-site flex flex-col gap-1 py-6" aria-label="Mobile">
              {navLinks.map((link) =>
                link.subLinks ? (
                  <div key={link.label} className="py-2">
                    <p className="eyebrow mb-3 px-1">{link.label}</p>
                    <div className="flex flex-col gap-1 border-l-2 border-accent/40 pl-4">
                      {link.subLinks.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMenuOpen(false)}
                          className="py-2.5 text-base font-medium text-ink/80 transition-colors hover:text-ink"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href || '#'}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-line/60 py-3.5 text-base font-semibold text-ink"
                  >
                    {link.label}
                  </Link>
                )
              )}
              <Link
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-4 w-full"
              >
                Get in Touch
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
