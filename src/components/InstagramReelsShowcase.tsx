"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Play,
  Pause,
  ExternalLink,
  Heart,
  MessageCircle,
  Sparkles,
  X,
  ArrowRight,
  Eye,
  Film,
  ImageIcon,
  ShieldCheck,
} from "lucide-react";

export interface ReelLookItem {
  id: string;
  shortcode: string;
  reelUrl: string;
  title: string;
  subtitle: string;
  category: "Bridal" | "Nikah & Pastel" | "Dupatta Craft" | "Reception & Trousseau";
  playbackMode: "ambient-motion" | "static-poster" | "click-to-watch";
  modeLabel: string;
  likes: string;
  comments?: string;
  badge: string;
  image: string;
  objectPosition?: string;
  description: string;
  motionClass?: "animate-ken-burns" | "animate-ken-burns-up";
  featuredCollab?: string;
  customizable?: boolean;
}

interface InstagramReelsShowcaseProps {
  onBookFitting: () => void;
}

export const CURATED_REELS: ReelLookItem[] = [
  {
    id: "reel-fringe-dupatta",
    shortcode: "DhU0oOetolJ",
    reelUrl: "https://www.instagram.com/reel/DhU0oOetolJ/",
    title: "Heirloom Ivory & Champagne Fringe Dupatta",
    subtitle: "Macro Zardozi Border & Kiran Tassel Detail",
    category: "Dupatta Craft",
    playbackMode: "ambient-motion",
    modeLabel: "Playing • Ambient Motion",
    likes: "14.1K",
    comments: "93",
    badge: "VIRAL • 14.1K LIKES",
    image: "/images/reels/reel-champagne-fringe.jpg",
    objectPosition: "center center",
    description:
      "Our most-loved viral couture reel celebrating intricate antique gold floral zardozi embroidery, fine sequin work, and delicate pearl-gold kiran fringe edging along champagne tissue silk.",
    motionClass: "animate-ken-burns",
    featuredCollab: "@sanu_khan27",
    customizable: true,
  },
  {
    id: "reel-crimson-veil",
    shortcode: "DhUtR3XBPR3",
    reelUrl: "https://www.instagram.com/reel/DhUtR3XBPR3/",
    title: "Crimson Bridal Veil-Canopy Reveal",
    subtitle: "Royal Maroon Velvet & Emerald Kundan",
    category: "Bridal",
    playbackMode: "ambient-motion",
    modeLabel: "Playing • Ambient Motion",
    likes: "249",
    comments: "14",
    badge: "SIGNATURE REEL",
    image: "/images/bridal-collection.jpg",
    objectPosition: "center top",
    description:
      "A breathtaking veil-canopy bridal reveal crafted in deep burgundy velvet and scalloped gold-bordered sheer crimson net, paired seamlessly with heirloom emerald and polki kundan jewelry.",
    motionClass: "animate-ken-burns-up",
    featuredCollab: "@jesmin_parvin_17",
    customizable: true,
  },
  {
    id: "reel-bronze-maroon",
    shortcode: "DhZ3UsAReGX",
    reelUrl: "https://www.instagram.com/reel/DhZ3UsAReGX/",
    title: "Bronze & Antique-Gold Bridal Detail",
    subtitle: "Handcrafted Zardozi & Green-Stone Border",
    category: "Bridal",
    playbackMode: "ambient-motion",
    modeLabel: "Playing • Ambient Motion",
    likes: "226",
    comments: "2",
    badge: "TOP BRIDAL EDIT",
    image: "/images/journal-jewellery.jpg",
    objectPosition: "center center",
    description:
      "Dense antique-gold and bronze handwork woven over rich maroon textiles, finished with delicate green-stone border accents and bespoke bridal jewelry styling at our Vakola boutique.",
    motionClass: "animate-ken-burns",
    customizable: true,
  },
  {
    id: "reel-ivory-nikah",
    shortcode: "Dhj5lzoSetq",
    reelUrl: "https://www.instagram.com/reel/Dhj5lzoSetq/",
    title: "Ivory & Silver Nikah Bridal Edit",
    subtitle: "Heavily Embellished Pearl-Cuff Couture",
    category: "Nikah & Pastel",
    playbackMode: "ambient-motion",
    modeLabel: "Playing • Ambient Motion",
    likes: "73",
    comments: "0",
    badge: "NIKAH & IVORY",
    image: "/images/journal-trends.jpg",
    objectPosition: "center top",
    description:
      "Graceful ivory and silver couture crafted for Nikah and intimate daytime ceremonies, highlighting hand-finished pearl details and whisper-soft bordered sheer veils.",
    motionClass: "animate-ken-burns-up",
    customizable: true,
  },
  {
    id: "reel-real-burgundy",
    shortcode: "Dhj5wUVO6Mg",
    reelUrl: "https://www.instagram.com/reel/Dhj5wUVO6Mg/",
    title: "Exclusively Bridal — Mumbai Edit",
    subtitle: "Real Boutique Shoot • Deep Burgundy & Blush Veil",
    category: "Bridal",
    playbackMode: "static-poster",
    modeLabel: "Static Poster • Clean Still",
    likes: "170",
    comments: "2",
    badge: "REAL BOUTIQUE PIECE",
    image: "/images/reels/real-mumbai-burgundy.jpg",
    objectPosition: "center top",
    description:
      "Captured directly from the Almas Bridal Gallery Mumbai collection — royal burgundy velvet embroidered in gold & silver motifs with a soft scalloped blush-pink net dupatta.",
    customizable: true,
  },
  {
    id: "reel-champagne-sequin",
    shortcode: "DhhobTjJQq-",
    reelUrl: "https://www.instagram.com/reel/DhhobTjJQq-/",
    title: "Champagne Sequined Bridal Lehenga",
    subtitle: "Full-Length Shimmering Walima Silhouette",
    category: "Reception & Trousseau",
    playbackMode: "static-poster",
    modeLabel: "Static Poster • Clean Still",
    likes: "60",
    comments: "0",
    badge: "LONDON HERITAGE",
    image: "/images/hero-bride.jpg",
    objectPosition: "center top",
    description:
      "A luminous champagne-gold sequined bridal lehenga with full royal flare and sheer gold dupatta — reflecting 27 years of London bridal artistry now at Vakola, Santacruz East.",
    customizable: true,
  },
  {
    id: "reel-coral-flared",
    shortcode: "DhX1Swnhhqp",
    reelUrl: "https://www.instagram.com/reel/DhX1Swnhhqp/",
    title: "Coral-Rose Flared Sangeet Lehenga",
    subtitle: "Scalloped Embroidered Net Dupatta",
    category: "Reception & Trousseau",
    playbackMode: "click-to-watch",
    modeLabel: "Click to Watch on Instagram",
    likes: "29",
    comments: "0",
    badge: "SANGEET & RECEPTION",
    image: "/images/reception-collection.jpg",
    objectPosition: "center top",
    description:
      "A refined full-length rose and blush-coral flared lehenga finished with glittering crystal work and scalloped borders. Available for private trials and custom sizing in Mumbai.",
    featuredCollab: "@jesmin_parvin_17",
    customizable: true,
  },
  {
    id: "reel-pastel-sage-link",
    shortcode: "DhhoPVZgNU2",
    reelUrl: "https://www.instagram.com/reel/DhhoPVZgNU2/",
    title: "Pastel Sage Pearl Nikah Gown",
    subtitle: "Available in Any Colour, Size & Cut",
    category: "Nikah & Pastel",
    playbackMode: "click-to-watch",
    modeLabel: "Click to Watch on Instagram",
    likes: "40",
    comments: "1",
    badge: "BESPOKE CUSTOM FIT",
    image: "/images/london-to-mumbai.webp",
    objectPosition: "center center",
    description:
      "From our London-to-Mumbai custom tailoring studio: pastel sage-mint pearl gowns and engagement anarkalis crafted to order in any colour, size, and cut for family celebrations.",
    customizable: true,
  },
];

const InstagramIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

export default function InstagramReelsShowcase({
  onBookFitting,
}: InstagramReelsShowcaseProps) {
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [selectedReel, setSelectedReel] = useState<ReelLookItem | null>(null);
  const [filterMode, setFilterMode] = useState<string>("all");

  const ambientReels = CURATED_REELS.filter(
    (r) => r.playbackMode === "ambient-motion"
  );
  const posterAndLinkReels = CURATED_REELS.filter(
    (r) => r.playbackMode !== "ambient-motion"
  );

  const visibleAmbient =
    filterMode === "all" || filterMode === "motion"
      ? ambientReels
      : ambientReels.filter((r) => r.category === filterMode);

  const visibleStatic =
    filterMode === "motion"
      ? []
      : filterMode === "all"
      ? posterAndLinkReels
      : posterAndLinkReels.filter((r) => r.category === filterMode);

  const leadReel = visibleAmbient[0] || ambientReels[0];
  const companionReels = visibleAmbient.slice(1);

  return (
    <section
      id="reels"
      className="bg-[#0F0C0A] text-[#FAF7F2] py-16 sm:py-24 relative overflow-hidden border-t border-b border-[#2B231B]"
    >
      {/* Subtle golden radial glow */}
      <div className="absolute -top-24 left-1/4 w-[28rem] h-[28rem] bg-[#D4AF37]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-[24rem] h-[24rem] bg-[#6B1B25]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#2B231B]">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] uppercase tracking-[0.28em] font-semibold">
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>As Seen on @almas.bridal.gallery</span>
              <span className="text-[#5A4F42]">•</span>
              <span className="text-[#C8BCAE]">1.7K+ Followers</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-normal tracking-tight">
              Couture Reels &amp;{" "}
              <span className="italic text-[#E5C175] font-light">
                Motion Lookbook
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-[#B8AC9D] font-light max-w-2xl leading-relaxed">
              Curated directly from our latest Instagram bridal showcase — featuring smooth ambient motion previews for our top-performing looks, clean static posters for crisp inspection, and direct reel links to watch live boutique try-ons.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Motion Play/Pause toggle */}
            <button
              onClick={() => setMotionEnabled((prev) => !prev)}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#3E3328] hover:border-[#D4AF37] text-[11px] uppercase tracking-wider text-[#E8DCCB] hover:text-[#D4AF37] transition-colors bg-[#191410]"
            >
              {motionEnabled ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Pause Motion</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Play Motion</span>
                </>
              )}
            </button>

            <a
              href="https://www.instagram.com/almas.bridal.gallery/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C69A59] via-[#D4AF37] to-[#B38747] hover:brightness-110 text-[#140F0A] px-5 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-bold shadow-lg transition-all"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Follow @almas.bridal.gallery</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          {[
            { id: "all", label: "All Curated Looks" },
            { id: "motion", label: "Playing Reels (Ambient)" },
            { id: "Bridal", label: "Royal Bridal" },
            { id: "Nikah & Pastel", label: "Nikah & Pastel" },
            { id: "Dupatta Craft", label: "Dupatta Craft" },
            { id: "Reception & Trousseau", label: "Reception & Sangeet" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterMode(tab.id)}
              className={`px-4 py-1.5 rounded-full text-[11px] uppercase tracking-widest transition-all border ${
                filterMode === tab.id
                  ? "bg-[#D4AF37] text-[#140F0A] border-[#D4AF37] font-semibold"
                  : "bg-[#191410] text-[#BFB3A4] border-[#332A22] hover:border-[#D4AF37]/60 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Part 1: Playing / Ambient Motion Lookbook Bento Grid */}
        {visibleAmbient.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-medium">
                <Film className="w-3.5 h-3.5" />
                <span>Playing Now — Curated Ambient Motion Reels</span>
              </div>
              <span className="text-[11px] text-[#8F8273] hidden sm:inline">
                Click any reel for couture notes &amp; Instagram video link
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Lead Viral Anchor Card (lg:col-span-5) */}
              {leadReel && (
                <article
                  onClick={() => setSelectedReel(leadReel)}
                  className="lg:col-span-5 group relative rounded-2xl overflow-hidden border-2 border-[#D4AF37]/45 hover:border-[#D4AF37] cursor-pointer shadow-2xl min-h-[460px] lg:min-h-[560px] bg-[#18120E]"
                >
                  <div className="absolute inset-0 overflow-hidden">
                    <Image
                      src={leadReel.image}
                      alt={leadReel.title}
                      fill
                      className={`object-cover ${
                        leadReel.motionClass || "animate-ken-burns"
                      } ${!motionEnabled ? "animate-ken-burns-paused" : ""}`}
                      style={{ objectPosition: leadReel.objectPosition || "center" }}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                    {/* Subtle champagne light shimmer sweep */}
                    {motionEnabled && (
                      <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#F5DE9C]/12 to-transparent animate-gold-shimmer pointer-events-none" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/20" />
                  </div>

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                    <span className="inline-flex items-center gap-1.5 bg-[#120D0A]/85 backdrop-blur-sm border border-[#D4AF37]/70 text-[#F5DE9C] px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold">
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-[#D4AF37] ${
                          motionEnabled ? "animate-ping" : ""
                        }`}
                      />
                      {leadReel.badge}
                    </span>

                    <span className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-[#120D0A] transition-colors">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>

                  {/* Bottom Details */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10 space-y-2.5">
                    <div className="flex items-center gap-3 text-[11px] text-[#E5C175]">
                      <span className="flex items-center gap-1 font-semibold">
                        <Heart className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                        {leadReel.likes} likes
                      </span>
                      {leadReel.comments && leadReel.comments !== "0" && (
                        <span className="flex items-center gap-1 text-[#C8BCAE]">
                          <MessageCircle className="w-3.5 h-3.5" />
                          {leadReel.comments}
                        </span>
                      )}
                      {leadReel.featuredCollab && (
                        <span className="text-[#B8AC9D]">
                          • Collab {leadReel.featuredCollab}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl text-white leading-tight group-hover:text-[#F5DE9C] transition-colors">
                      {leadReel.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#D8CEBF] font-light line-clamp-2">
                      {leadReel.description}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#F5DE9C] font-semibold">
                        <span>Preview Look &amp; Reel</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </article>
              )}

              {/* Companion Ambient Motion Cards (lg:col-span-7) */}
              {companionReels.length > 0 && (
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {companionReels.map((reel) => (
                    <article
                      key={reel.id}
                      onClick={() => setSelectedReel(reel)}
                      className="group relative rounded-2xl overflow-hidden border border-[#362B22] hover:border-[#D4AF37] cursor-pointer shadow-xl aspect-[3/4] lg:aspect-auto lg:min-h-[270px] bg-[#18120E]"
                    >
                      <div className="absolute inset-0 overflow-hidden">
                        <Image
                          src={reel.image}
                          alt={reel.title}
                          fill
                          className={`object-cover ${
                            reel.motionClass || "animate-ken-burns"
                          } ${!motionEnabled ? "animate-ken-burns-paused" : ""}`}
                          style={{ objectPosition: reel.objectPosition || "center" }}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 22vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/15" />
                      </div>

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-1.5 z-10">
                        <span className="bg-black/75 backdrop-blur-sm border border-[#D4AF37]/50 text-[#F5DE9C] px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-widest font-semibold truncate">
                          {reel.badge}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37] group-hover:text-[#120D0A] transition-colors">
                          <Play className="w-3 h-3 fill-current ml-0.5" />
                        </span>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-4 z-10 space-y-1">
                        <div className="flex items-center gap-2 text-[10px] text-[#E5C175]">
                          <Heart className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                          <span>{reel.likes}</span>
                          <span className="text-[#8E8172]">• Reel</span>
                        </div>
                        <h3 className="font-serif text-lg text-white leading-snug group-hover:text-[#F5DE9C] transition-colors">
                          {reel.title}
                        </h3>
                        <p className="text-[11px] text-[#C8BCAE] font-light line-clamp-1">
                          {reel.subtitle}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Part 2: Static Posters & Click-to-Watch Instagram Edit */}
        {visibleStatic.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#C8BCAE] font-medium">
                <ImageIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Curated Static Posters &amp; Click-to-Watch Reels</span>
              </div>
              <span className="text-[11px] text-[#8F8273] hidden sm:inline">
                Non-autoplay to keep page fast &amp; serene
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleStatic.map((reel) => (
                <article
                  key={reel.id}
                  onClick={() => setSelectedReel(reel)}
                  className="group cursor-pointer rounded-xl overflow-hidden bg-[#17120E] border border-[#2F251D] hover:border-[#D4AF37]/80 transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#221A14]">
                    <Image
                      src={reel.image}
                      alt={reel.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: reel.objectPosition || "center" }}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

                    <div className="absolute top-3 left-3">
                      <span className="bg-black/75 backdrop-blur-sm border border-[#D4AF37]/45 text-[#F5DE9C] px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-widest font-semibold">
                        {reel.badge}
                      </span>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="bg-[#FAF7F2]/95 text-[#1A140F] px-3.5 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold flex items-center gap-1.5 shadow-xl">
                        {reel.playbackMode === "click-to-watch" ? (
                          <>
                            <Play className="w-3 h-3 fill-current" />
                            <span>Watch Reel</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3 h-3" />
                            <span>View Poster</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] text-[#E5C175]">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                        {reel.likes} likes
                      </span>
                      <span className="text-[#D8CEBF] uppercase tracking-wider">
                        {reel.playbackMode === "click-to-watch"
                          ? "IG Reel"
                          : "Poster"}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h3 className="font-serif text-lg text-white group-hover:text-[#F5DE9C] transition-colors leading-snug">
                        {reel.title}
                      </h3>
                      <p className="text-[11px] text-[#A89B8B] font-light mt-1">
                        {reel.subtitle}
                      </p>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-[#C69A59] pt-1 border-t border-[#2B221B] flex items-center justify-between">
                      <span>{reel.modeLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Editorial Curation Footnote (subtle transparency for client & guests) */}
        <div className="mt-10 pt-6 border-t border-[#261E18] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#9E9080]">
          <p className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
            <span>
              Available in{" "}
              <strong className="text-[#E8DCCB]">
                any colour, size &amp; custom cut
              </strong>{" "}
              at our Vakola, Santacruz East flagship boutique.
            </span>
          </p>

          <a
            href="https://www.instagram.com/almas.bridal.gallery/reels/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D4AF37] hover:underline font-medium flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Explore All 98+ Posts &amp; Reels on Instagram</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Interactive Reel Preview Modal */}
      {selectedReel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedReel(null)}
        >
          <div
            className="bg-[#18130F] border border-[#D4AF37]/50 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedReel(null)}
              aria-label="Close reel preview"
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-[#D4AF37] hover:text-[#140F0A] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Visual Preview */}
            <div className="md:col-span-6 relative aspect-[4/5] md:aspect-auto md:min-h-[460px] overflow-hidden bg-[#100C09]">
              <Image
                src={selectedReel.image}
                alt={selectedReel.title}
                fill
                className={`object-cover ${
                  selectedReel.playbackMode === "ambient-motion" && motionEnabled
                    ? selectedReel.motionClass || "animate-ken-burns"
                    : ""
                }`}
                style={{ objectPosition: selectedReel.objectPosition || "center" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
              <div className="absolute top-4 left-4">
                <span className="bg-black/80 border border-[#D4AF37]/60 text-[#F5DE9C] px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold">
                  {selectedReel.badge}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="flex items-center gap-1.5 text-[#F5DE9C]">
                  <Heart className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                  {selectedReel.likes} likes
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#D8CEBF]">
                  {selectedReel.modeLabel}
                </span>
              </div>
            </div>

            {/* Right Couture Details & Actions */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#D4AF37] text-[10px] uppercase tracking-[0.25em] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{selectedReel.category}</span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white leading-tight">
                    {selectedReel.title}
                  </h3>
                  <p className="font-serif italic text-sm text-[#E5C175] mt-1">
                    {selectedReel.subtitle}
                  </p>
                </div>

                <div className="w-12 h-[1.5px] bg-[#C69A59]" />

                <p className="text-xs sm:text-sm text-[#CFC4B5] font-light leading-relaxed">
                  {selectedReel.description}
                </p>

                {selectedReel.featuredCollab && (
                  <p className="text-[11px] text-[#A89B8B]">
                    Featured Reel Collaboration:{" "}
                    <span className="text-[#E5C175] font-medium">
                      {selectedReel.featuredCollab}
                    </span>
                  </p>
                )}

                {selectedReel.customizable && (
                  <div className="p-3 rounded-xl bg-[#241B14] border border-[#3E3024] text-[11px] text-[#E8DCCB]">
                    ✨ Tailored exclusively to order in{" "}
                    <strong>any colour, size, and cut</strong> — London • Mumbai • Colombo heritage craftsmanship.
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={selectedReel.reelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-to-r from-[#C69A59] via-[#D4AF37] to-[#B38747] hover:brightness-110 text-[#140F0A] py-3 rounded-lg text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Watch Full Reel on Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => {
                    setSelectedReel(null);
                    onBookFitting();
                  }}
                  className="w-full border border-[#D4AF37]/60 hover:bg-[#D4AF37]/15 text-[#F5DE9C] py-3 rounded-lg text-xs uppercase tracking-widest font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Book Private Fitting for This Look</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
