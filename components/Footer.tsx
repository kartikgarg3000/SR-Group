'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from 'react-icons/fa';
import { navLinks } from '@/lib/data';

const businessLinks = [
  { href: '/chemicals', label: 'SR Trade Vision' },
  { href: '/industrial', label: 'SR Industrial Corp' },
];

const socialLinks = [
  { href: 'https://wa.me/91XXXXXXXXXX', icon: FaWhatsapp, label: 'WhatsApp' },
  { href: 'https://facebook.com/your-page', icon: FaFacebook, label: 'Facebook' },
  { href: 'https://linkedin.com/company/your-company', icon: FaLinkedin, label: 'LinkedIn' },
  { href: 'https://instagram.com/your-page', icon: FaInstagram, label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.jpg"
                alt="SR Group"
                width={160}
                height={54}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65 md:text-base">
              Pioneering excellence in chemical and industrial solutions since 1983.
            </p>
            <div className="mt-8 flex gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 transition-colors hover:border-accent-bright hover:text-accent-bright"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) =>
                link.href ? (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ) : null
              )}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
              Our Businesses
            </h3>
            <ul className="mt-5 space-y-3">
              {businessLinks.map((business) => (
                <li key={business.href}>
                  <Link
                    href={business.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {business.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex gap-3">
                <FaMapMarkerAlt className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-bright" />
                <span>123 Industrial Area, Muzaffarnagar, UP, India</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="h-4 w-4 flex-shrink-0 text-accent-bright" />
                <a href="tel:+911234567890" className="transition-colors hover:text-white">
                  +91 123-456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="h-4 w-4 flex-shrink-0 text-accent-bright" />
                <a href="mailto:contact@srgroup.com" className="transition-colors hover:text-white">
                  contact@srgroup.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} SR Group. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
