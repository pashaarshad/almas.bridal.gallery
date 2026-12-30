"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, ShieldCheck, ExternalLink, Globe } from "lucide-react";

const InstagramGlyph = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#0D0D0D] text-[#ECE6DC] border-t border-[#24211D] relative overflow-hidden"
    >
      {/* Subtle background ambient gold glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 lg:pt-14 lg:pb-28 relative z-10">
        {/* Prominent Visible Instagram Banner Inside Footer */}
        <div className="mb-12 rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#1A120E] via-[#261614] to-[#1A120E] p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-5 shadow-xl">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2px] flex-shrink-0 shadow-lg">
              <div className="w-full h-full rounded-[10px] bg-[#140F0C] flex items-center justify-center text-[#F5DE9C]">
                <InstagramGlyph className="w-6 h-6" />
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#D4AF37] font-semibold">
                Official Instagram • 1.7K+ Followers • 98+ Posts &amp; Reels
              </p>
              <a
                href="https://www.instagram.com/almas.bridal.gallery/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-xl sm:text-2xl text-white hover:text-[#F5DE9C] transition-colors inline-flex items-center gap-1.5"
              >
                <span>instagram.com/almas.bridal.gallery</span>
                <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/almas.bridal.gallery/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C69A59] via-[#D4AF37] to-[#B38747] hover:brightness-110 text-[#140F0A] px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-bold transition-all shadow-md"
            >
              <InstagramGlyph className="w-4 h-4" />
              <span>Follow @almas.bridal.gallery</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://wa.me/919004656157?s=t"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#3E352C] hover:border-[#25D366] text-[#E8DCCB] hover:text-[#34D399] px-4 py-2.5 rounded-full text-xs uppercase tracking-widest font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Column 1: Logo, Tagline, Visible Social Links (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="relative h-14 w-56">
              <Image
                src="/logos/logo-gold-bright.png"
                alt="ALMAS BRIDAL GALLERY"
                fill
                className="object-contain object-left"
              />
            </div>

            <p className="text-xs uppercase tracking-[0.25em] text-[#C69A59] font-medium">
              Brides • Dreams • Forever
            </p>

            <p className="text-xs text-[#9E9589] font-light max-w-sm leading-relaxed">
              27 Years of Timeless Elegance. Bespoke luxury bridal &amp; groom couture across London, Mumbai, and Colombo — tailored in any colour, size, and cut.
            </p>

            {/* Visible Handle Links */}
            <div className="space-y-2.5 pt-1 text-xs">
              <a
                href="https://www.instagram.com/almas.bridal.gallery/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#F5DE9C] hover:text-white transition-colors font-medium group"
              >
                <span className="w-8 h-8 rounded-full border border-[#D4AF37]/60 bg-[#1B1410] flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#140F0A] transition-colors">
                  <InstagramGlyph className="w-4 h-4" />
                </span>
                <span>@almas.bridal.gallery</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>

              <a
                href="https://www.almasofficial.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#C8BCAE] hover:text-[#D4AF37] transition-colors"
              >
                <span className="w-8 h-8 rounded-full border border-[#2D2A26] flex items-center justify-center text-[#C69A59]">
                  <Globe className="w-4 h-4" />
                </span>
                <span>www.almasofficial.in</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-cinzel text-sm uppercase tracking-[0.2em] text-[#F3EEE6] font-semibold">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs text-[#A89E90] font-light">
              <li>
                <a href="#hero" className="hover:text-[#D4AF37] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#D4AF37] transition-colors">
                  Bridal Collection
                </a>
              </li>
              <li>
                <a href="#reels" className="hover:text-[#D4AF37] transition-colors">
                  Couture Reels
                </a>
              </li>
              <li>
                <a href="#our-story" className="hover:text-[#D4AF37] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#D4AF37] transition-colors">
                  Store Location
                </a>
              </li>
              <li>
                <a href="#journal" className="hover:text-[#D4AF37] transition-colors">
                  Journal
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-[#D4AF37] hover:underline flex items-center gap-1 font-medium"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Panel</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Mumbai Flagship Boutique Details (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-cinzel text-sm uppercase tracking-[0.2em] text-[#F3EEE6] font-semibold">
              Mumbai Boutique
            </h3>
            <ul className="space-y-3 text-xs text-[#A89E90] font-light">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#C69A59] flex-shrink-0 mt-0.5" />
                <div>
                  <span>
                    Shop No. 2 Vaviya Mansion 33/257, Anand Nagar, Om Co-op HSG SOC Ltd, Nehru Road, Vakola, Santacruz (E), Mumbai 400055
                  </span>
                  <a
                    href="https://maps.app.goo.gl/nd9u8M5uEYpEXfCT9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[#D4AF37] hover:underline text-[11px] font-medium mt-1"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#C69A59] flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+919004656157" className="hover:text-[#D4AF37] transition-colors">
                    +91 90046 56157
                  </a>
                  <a href="tel:+918655071053" className="hover:text-[#D4AF37] transition-colors">
                    +91 86550 71053
                  </a>
                  <a href="tel:+919892274267" className="hover:text-[#D4AF37] transition-colors">
                    +91 98922 74267
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#C69A59] flex-shrink-0" />
                <a
                  href="mailto:almascoutureofficial@gmail.com"
                  className="hover:text-[#D4AF37] transition-colors break-all"
                >
                  almascoutureofficial@gmail.com
                </a>
              </li>
            </ul>

            <div className="pt-1 text-[11px] text-[#A69784] leading-relaxed">
              Global Ateliers: London • Mumbai • Colombo
            </div>
          </div>

          {/* Column 4: Royal Couple Gold Line Art (lg:col-span-3) */}
          <div className="lg:col-span-3 flex justify-center lg:justify-end">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 opacity-80 hover:opacity-100 transition-opacity">
              <Image
                src="/images/footer-royal-couple.png"
                alt="Almas Royal Couple Gold Line Art"
                fill
                className="object-contain object-center"
              />
            </div>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="mt-14 pt-8 border-t border-[#221F1B] flex flex-col sm:flex-row justify-between items-center text-[11px] text-[#736B5F] font-light gap-4">
          <p>© 2026 ALMAS BRIDAL GALLERY. All Rights Reserved.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="https://www.instagram.com/almas.bridal.gallery/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4AF37] hover:underline font-medium"
            >
              Instagram: @almas.bridal.gallery
            </a>
            <Link href="/admin" className="hover:text-[#D4AF37] transition-colors">
              Store Manager Portal
            </Link>
            <a
              href="https://maps.app.goo.gl/nd9u8M5uEYpEXfCT9"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D4AF37] transition-colors"
            >
              Directions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
