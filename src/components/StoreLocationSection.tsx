"use client";

import React from "react";
import { MapPin, Navigation, Phone, ExternalLink } from "lucide-react";

export default function StoreLocationSection() {
  const googleMapsUrl = "https://maps.app.goo.gl/nd9u8M5uEYpEXfCT9";

  return (
    <section id="location" className="bg-[#FAF7F2] py-16 sm:py-20 border-t border-[#EAE0CD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-3">
            <span className="w-12 sm:w-20 h-[1px] bg-[#C69A59]" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#A67936]">
              VISIT OUR FLAGSHIP BOUTIQUE
            </span>
            <span className="w-12 sm:w-20 h-[1px] bg-[#C69A59]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1E1915] font-normal tracking-tight">
            Almas Bridal Gallery Mumbai
          </h2>
          <p className="text-xs sm:text-sm text-[#776F64] tracking-wider uppercase font-light mt-2">
            Experience Bespoke Bridal & Groom Couture in Person
          </p>
        </div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Address, Phone, Store Details & Directions CTA */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#1E1814] via-[#2A201A] to-[#17120E] text-[#FAF7F2] p-8 sm:p-10 rounded-2xl border-2 border-[#D4AF37]/50 shadow-2xl flex flex-col justify-between space-y-6">
            
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F5DE9C] px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Santacruz East, Mumbai</span>
              </div>

              <div>
                <h3 className="font-serif text-2xl text-white">
                  Mumbai Flagship Boutique
                </h3>
                <p className="text-xs text-[#C7BBAE] font-light mt-1">
                  Exclusively for brides and royal groom attire.
                </p>
              </div>

              <div className="w-12 h-[1.5px] bg-[#C69A59]" />

              {/* Exact Address */}
              <div className="space-y-2 text-xs sm:text-sm text-[#E8DCCB] leading-relaxed">
                <p className="font-medium text-white flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <span>
                    Shop No. 2, Vaviya Mansion 33/257, Anand Nagar, Om Co-op HSG SOC Ltd, Nehru Road, Vakola, Santacruz (East), Mumbai 400055, Maharashtra, India
                  </span>
                </p>
              </div>

              {/* Phone Contacts */}
              <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs text-[#D8CEBF]">
                <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                  Store Contact Numbers:
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <a href="tel:+919004656157" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">
                    <Phone className="w-3 h-3 text-[#D4AF37]" />
                    <span>+91 90046 56157</span>
                  </a>
                  <a href="tel:+918655071053" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">
                    <Phone className="w-3 h-3 text-[#D4AF37]" />
                    <span>+91 86550 71053</span>
                  </a>
                  <a href="tel:+919892274267" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">
                    <Phone className="w-3 h-3 text-[#D4AF37]" />
                    <span>+91 98922 74267</span>
                  </a>
                </div>
              </div>

              {/* Visiting Hours */}
              <div className="text-[11px] text-[#A69784]">
                <p><strong>Store Timings:</strong> 11:00 AM – 9:00 PM (Monday – Sunday)</p>
                <p className="text-[10px] text-[#C69A59] mt-0.5">Prior appointment recommended for bespoke VIP fitting sessions.</p>
              </div>
            </div>

            {/* Direct Google Maps Navigation Button */}
            <div className="pt-4">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-[#C69A59] via-[#D4AF37] to-[#B38747] hover:brightness-110 text-[#1A140F] py-3.5 px-6 rounded-xl text-xs uppercase tracking-widest font-bold shadow-lg transition-all flex items-center justify-center gap-2 group"
              >
                <Navigation className="w-4 h-4 text-[#1A140F] group-hover:rotate-45 transition-transform" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive Embed */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border-2 border-[#E5DAC8] shadow-2xl relative min-h-[380px] sm:min-h-[460px] bg-[#ECE4D8]">
            <iframe
              title="Almas Bridal Gallery Mumbai Google Maps Location"
              src="https://maps.google.com/maps?q=Almas+Bridal+Gallery+Vakola+Santacruz+East+Mumbai+400055&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[380px] sm:min-h-[460px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Top-Right Badge Overlay */}
            <div className="absolute top-4 right-4 bg-[#1A1410]/90 backdrop-blur-sm border border-[#D4AF37]/60 text-white px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-2 pointer-events-none">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#F5DE9C]">
                Mumbai Store Open
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
