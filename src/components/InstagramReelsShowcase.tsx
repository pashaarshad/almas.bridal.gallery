"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  ExternalLink,
  Heart,
  Sparkles,
  X,
  ArrowRight,
  Film,
  ShieldCheck,
} from "lucide-react";

export interface ReelLookItem {
  id: string;
  shortcode: string;
  reelUrl: string;
  videoSrc: string;
  posterSrc: string;
  title: string;
  subtitle: string;
  category: "Bridal" | "Nikah & Pastel" | "Champagne & Gold" | "Behind the Scenes";
  playbackMode: "autoplay" | "click-to-play";
  likes: string;
  comments?: string;
  badge: string;
  description: string;
  duration: string;
  featuredCollab?: string;
}

interface InstagramReelsShowcaseProps {
  onBookFitting: () => void;
}

export const REAL_INSTAGRAM_VIDEOS: ReelLookItem[] = [
  {
    id: "vid-DhU0oOetolJ",
    shortcode: "DhU0oOetolJ",
    reelUrl: "https://www.instagram.com/p/DhU0oOetolJ/",
    videoSrc: "/videos/DhU0oOetolJ.mp4",
    posterSrc: "/videos/posters/DhU0oOetolJ.jpg",
    title: "Viral Champagne Gold Fringe Couture",
    subtitle: "14.1K Likes • Real Boutique Showcase",
    category: "Champagne & Gold",
    playbackMode: "autoplay",
    likes: "14.1K",
    comments: "93",
    badge: "VIRAL • 14.1K LIKES",
    duration: "0:18",
    description:
      "Our #1 viral Instagram reel featuring delicate champagne-gold handwork, floral zardozi detailing, and shimmering kiran fringe sleeves inside the Almas Bridal Gallery.",
    featuredCollab: "@sanu_khan27",
  },
  {
    id: "vid-DhFJvP3MoMg",
    shortcode: "DhFJvP3MoMg",
    reelUrl: "https://www.instagram.com/p/DhFJvP3MoMg/",
    videoSrc: "/videos/DhFJvP3MoMg.mp4",
    posterSrc: "/videos/posters/DhFJvP3MoMg.jpg",
    title: "Royal Crimson at Almas Signature Wall",
    subtitle: "Real Flagship Boutique Feature",
    category: "Bridal",
    playbackMode: "autoplay",
    likes: "Featured",
    badge: "ALMAS SIGNATURE",
    duration: "0:18",
    description:
      "Heavily hand-embroidered crimson maroon bridal lehenga paired with a gold-bordered sheer veil, filmed directly against our Vakola flagship wall.",
  },
  {
    id: "vid-DhhobTjJQq-",
    shortcode: "DhhobTjJQq-",
    reelUrl: "https://www.instagram.com/p/DhhobTjJQq-/",
    videoSrc: "/videos/DhhobTjJQq-.mp4",
    posterSrc: "/videos/posters/DhhobTjJQq-.jpg",
    title: "Champagne Sequined Bridal Train",
    subtitle: "Luminous Hand-Embroidered Walima Silhouette",
    category: "Champagne & Gold",
    playbackMode: "autoplay",
    likes: "60",
    badge: "LONDON HERITAGE",
    duration: "0:15",
    description:
      "Full-length shimmering champagne-gold sequined bridal lehenga train sparkling across our Mumbai boutique floor — 27 years of London bridal heritage.",
  },
  {
    id: "vid-Dhj5lzoSetq",
    shortcode: "Dhj5lzoSetq",
    reelUrl: "https://www.instagram.com/p/Dhj5lzoSetq/",
    videoSrc: "/videos/Dhj5lzoSetq.mp4",
    posterSrc: "/videos/posters/Dhj5lzoSetq.jpg",
    title: "Ivory & Silver Nikah Bridal Edit",
    subtitle: "Pearl Cuffs & Sheer Bordered Veil",
    category: "Nikah & Pastel",
    playbackMode: "autoplay",
    likes: "73",
    badge: "NIKAH & IVORY",
    duration: "0:18",
    description:
      "An exquisite ivory and silver Nikah bridal ensemble featuring hand-finished pearl cuffs and a delicate sheer silver-bordered net dupatta.",
  },
  {
    id: "vid-DhLCE3oRFVx",
    shortcode: "DhLCE3oRFVx",
    reelUrl: "https://www.instagram.com/p/DhLCE3oRFVx/",
    videoSrc: "/videos/DhLCE3oRFVx.mp4",
    posterSrc: "/videos/posters/DhLCE3oRFVx.jpg",
    title: "Crimson Sheer Veil Canopy Reveal",
    subtitle: "Velvet Zardozi & Emerald Kundan",
    category: "Bridal",
    playbackMode: "autoplay",
    likes: "Featured",
    badge: "VEIL REVEAL",
    duration: "0:15",
    description:
      "Dramatic veil reveal inside the boutique showcasing intricate antique-gold embroidery over deep maroon velvet with a sheer crimson net dupatta.",
  },
  {
    id: "vid-Dhj5wUVO6Mg",
    shortcode: "Dhj5wUVO6Mg",
    reelUrl: "https://www.instagram.com/p/Dhj5wUVO6Mg/",
    videoSrc: "/videos/Dhj5wUVO6Mg.mp4",
    posterSrc: "/videos/posters/Dhj5wUVO6Mg.jpg",
    title: "Deep Burgundy & Gold Bridal Lehenga",
    subtitle: "170 Likes • Intricate Heritage Craft",
    category: "Bridal",
    playbackMode: "click-to-play",
    likes: "170",
    comments: "2",
    badge: "TOP BRIDAL",
    duration: "0:18",
    description:
      "Deep burgundy velvet bridal ensemble blended with dense gold zardozi embroidery and timeless royal elegance. Click to play the full real boutique video.",
  },
  {
    id: "vid-DhZ3UsAReGX",
    shortcode: "DhZ3UsAReGX",
    reelUrl: "https://www.instagram.com/p/DhZ3UsAReGX/",
    videoSrc: "/videos/DhZ3UsAReGX.mp4",
    posterSrc: "/videos/posters/DhZ3UsAReGX.jpg",
    title: "Bronze & Maroon Antique-Gold Edit",
    subtitle: "226 Likes • Green-Stone Border Detail",
    category: "Bridal",
    playbackMode: "click-to-play",
    likes: "226",
    comments: "2",
    badge: "226 LIKES",
    duration: "0:15",
    description:
      "Rich bronze and antique-gold embroidered bridal piece styled with a sheer maroon dupatta accented with subtle emerald-green stone detailing.",
  },
  {
    id: "vid-DhhoPVZgNU2",
    shortcode: "DhhoPVZgNU2",
    reelUrl: "https://www.instagram.com/p/DhhoPVZgNU2/",
    videoSrc: "/videos/DhhoPVZgNU2.mp4",
    posterSrc: "/videos/posters/DhhoPVZgNU2.jpg",
    title: "Pastel Sage Pearl Gown (Custom Fit)",
    subtitle: "Available in Any Colour, Size & Cut",
    category: "Nikah & Pastel",
    playbackMode: "click-to-play",
    likes: "40",
    comments: "1",
    badge: "CUSTOM ORDER",
    duration: "0:18",
    description:
      "Filmed in our Mumbai boutique showcasing pastel sage-mint pearl couture for Nikah, engagement, and family events — custom tailored in any colour, size, and cut.",
  },
  {
    id: "vid-Dg_4zQJiqkw",
    shortcode: "Dg_4zQJiqkw",
    reelUrl: "https://www.instagram.com/p/Dg_4zQJiqkw/",
    videoSrc: "/videos/Dg_4zQJiqkw.mp4",
    posterSrc: "/videos/posters/Dg_4zQJiqkw.jpg",
    title: "Mint Embroidered Engagement Styling",
    subtitle: "Live Fitting & Dupatta Drape",
    category: "Nikah & Pastel",
    playbackMode: "click-to-play",
    likes: "Reel",
    badge: "TRY-ON REEL",
    duration: "0:18",
    description:
      "Inside our Santacruz East studio — styling a pastel mint silver-embroidered ensemble with sheer dupatta draping for engagement and nikah celebrations.",
  },
];

const InstagramIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

function AutoPlayVideoCard({
  reel,
  isGlobalPlaying,
  isLead = false,
  onSelect,
}: {
  reel: ReelLookItem;
  isGlobalPlaying: boolean;
  isLead?: boolean;
  onSelect: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isGlobalPlaying) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [isGlobalPlaying]);

  return (
    <article
      onClick={onSelect}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer shadow-2xl bg-[#18120E] ${
        isLead
          ? "lg:col-span-5 border-2 border-[#D4AF37]/60 hover:border-[#D4AF37] min-h-[480px] lg:min-h-[580px]"
          : "border border-[#362B22] hover:border-[#D4AF37] aspect-[9/16] lg:aspect-auto lg:min-h-[280px]"
      }`}
    >
      <video
        ref={videoRef}
        src={reel.videoSrc}
        poster={reel.posterSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
      />

      {/* Gradient readability scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/25 pointer-events-none" />

      {/* Top Badges */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
        <span className="inline-flex items-center gap-1.5 bg-[#120D0A]/80 backdrop-blur-sm border border-[#D4AF37]/70 text-[#F5DE9C] px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] uppercase tracking-widest font-bold truncate">
          <span
            className={`w-1.5 h-1.5 rounded-full bg-[#D4AF37] ${
              isGlobalPlaying ? "animate-ping" : ""
            }`}
          />
          {reel.badge}
        </span>

        <span className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37] group-hover:text-[#120D0A] transition-colors">
          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
        </span>
      </div>

      {/* Bottom Info */}
      <div className={`absolute bottom-0 left-0 right-0 z-10 ${isLead ? "p-6 space-y-2" : "p-4 space-y-1"}`}>
        <div className="flex items-center gap-2.5 text-[10px] text-[#E5C175]">
          <span className="flex items-center gap-1 font-semibold">
            <Heart className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
            {reel.likes}
          </span>
          <span className="text-[#B8AC9D]">• {reel.duration} Real Reel</span>
        </div>

        <h3
          className={`font-serif text-white leading-tight group-hover:text-[#F5DE9C] transition-colors ${
            isLead ? "text-2xl sm:text-3xl" : "text-lg"
          }`}
        >
          {reel.title}
        </h3>

        {isLead ? (
          <>
            <p className="text-xs sm:text-sm text-[#D8CEBF] font-light line-clamp-2">
              {reel.description}
            </p>
            <span className="inline-flex items-center gap-1.5 pt-1 text-[11px] uppercase tracking-widest text-[#F5DE9C] font-semibold">
              <span>Watch Fullscreen Reel</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </>
        ) : (
          <p className="text-[11px] text-[#C8BCAE] font-light line-clamp-1">
            {reel.subtitle}
          </p>
        )}
      </div>
    </article>
  );
}

export default function InstagramReelsShowcase({
  onBookFitting,
}: InstagramReelsShowcaseProps) {
  const [globalPlaying, setGlobalPlaying] = useState(true);
  const [selectedReel, setSelectedReel] = useState<ReelLookItem | null>(null);
  const [filterMode, setFilterMode] = useState<string>("all");

  useEffect(() => {
    if (!selectedReel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedReel(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedReel]);

  const filteredAll =
    filterMode === "all"
      ? REAL_INSTAGRAM_VIDEOS
      : filterMode === "autoplay"
      ? REAL_INSTAGRAM_VIDEOS.filter((r) => r.playbackMode === "autoplay")
      : REAL_INSTAGRAM_VIDEOS.filter((r) => r.category === filterMode);

  const autoplayVideos = filteredAll.filter((r) => r.playbackMode === "autoplay");
  const clickToPlayVideos = filteredAll.filter(
    (r) => r.playbackMode === "click-to-play"
  );

  const leadReel = autoplayVideos[0];
  const companionReels = autoplayVideos.slice(1);

  return (
    <section
      id="reels"
      className="bg-[#0F0C0A] text-[#FAF7F2] py-16 sm:py-24 relative overflow-hidden border-t border-b border-[#2B231B]"
    >
      <div className="absolute -top-24 left-1/4 w-[28rem] h-[28rem] bg-[#D4AF37]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-[24rem] h-[24rem] bg-[#6B1B25]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#2B231B]">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] uppercase tracking-[0.28em] font-semibold">
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Real Boutique Videos • @almas.bridal.gallery</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-normal tracking-tight">
              Live Couture{" "}
              <span className="italic text-[#E5C175] font-light">
                Video Showcase
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-[#B8AC9D] font-light max-w-2xl leading-relaxed">
              Watch our real downloaded Instagram reels directly on the website — optimized in HD for instant, silky-smooth playback with no redirects needed. Tap any video to view fullscreen or book a private fitting.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setGlobalPlaying((prev) => !prev)}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#3E3328] hover:border-[#D4AF37] text-[11px] uppercase tracking-wider text-[#E8DCCB] hover:text-[#D4AF37] transition-colors bg-[#191410]"
            >
              {globalPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Pause Videos</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Play Videos</span>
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

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          {[
            { id: "all", label: `All Real Videos (${REAL_INSTAGRAM_VIDEOS.length})` },
            { id: "autoplay", label: "Playing Now" },
            { id: "Bridal", label: "Royal Bridal" },
            { id: "Champagne & Gold", label: "Champagne & Gold" },
            { id: "Nikah & Pastel", label: "Nikah & Pastel" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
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

        {/* Auto-Playing Real Videos Bento Grid */}
        {autoplayVideos.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-medium">
                <Film className="w-3.5 h-3.5" />
                <span>Playing Now — Real Auto-Looping Boutique Reels (HD)</span>
              </div>
              <span className="text-[11px] text-[#8F8273] hidden sm:inline">
                Muted autoplay • Tap any video to expand
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {leadReel && (
                <AutoPlayVideoCard
                  reel={leadReel}
                  isGlobalPlaying={globalPlaying}
                  isLead
                  onSelect={() => setSelectedReel(leadReel)}
                />
              )}

              {companionReels.length > 0 && (
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {companionReels.map((reel) => (
                    <AutoPlayVideoCard
                      key={reel.id}
                      reel={reel}
                      isGlobalPlaying={globalPlaying}
                      onSelect={() => setSelectedReel(reel)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Click-to-Play Real Videos Gallery Row */}
        {clickToPlayVideos.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#C8BCAE] font-medium">
                <Play className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>More Real Boutique Reels — Click to Play Video</span>
              </div>
              <span className="text-[11px] text-[#8F8273] hidden sm:inline">
                Loads instantly from local HD files
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {clickToPlayVideos.map((reel) => (
                <article
                  key={reel.id}
                  onClick={() => setSelectedReel(reel)}
                  className="group cursor-pointer rounded-xl overflow-hidden bg-[#17120E] border border-[#2F251D] hover:border-[#D4AF37]/80 transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div className="relative aspect-[9/14] overflow-hidden bg-[#221A14]">
                    <img
                      src={reel.posterSrc}
                      alt={reel.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

                    <div className="absolute top-3 left-3">
                      <span className="bg-black/75 backdrop-blur-sm border border-[#D4AF37]/50 text-[#F5DE9C] px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-widest font-semibold">
                        {reel.badge}
                      </span>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[#140F0A]/75 border-2 border-[#D4AF37] text-[#F5DE9C] flex items-center justify-center shadow-2xl group-hover:bg-[#D4AF37] group-hover:text-[#140F0A] group-hover:scale-110 transition-all">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] text-[#E5C175]">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                        {reel.likes}
                      </span>
                      <span className="bg-black/60 px-2 py-0.5 rounded text-[#FAF7F2]">
                        {reel.duration}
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
                    <p className="text-[10px] uppercase tracking-widest text-[#C69A59] pt-1.5 border-t border-[#2B221B] flex items-center justify-between">
                      <span>Play Video Now</span>
                      <Play className="w-3 h-3 fill-current" />
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Footnote */}
        <div className="mt-10 pt-6 border-t border-[#261E18] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#9E9080]">
          <p className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
            <span>
              12 official reels downloaded into{" "}
              <code className="text-[#E5C175] bg-white/5 px-1.5 py-0.5 rounded">
                /public/videos/
              </code>{" "}
              • Custom tailored in{" "}
              <strong className="text-[#E8DCCB]">any colour, size &amp; cut</strong>.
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

      {/* Fullscreen Real HTML5 Video Modal */}
      {selectedReel && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedReel(null)}
        >
          <div
            className="bg-[#18130F] border border-[#D4AF37]/50 rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedReel(null)}
              aria-label="Close reel preview"
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/70 text-white hover:bg-[#D4AF37] hover:text-[#140F0A] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Real Video Player */}
            <div className="md:col-span-6 relative bg-black flex items-center justify-center min-h-[420px] max-h-[82vh]">
              <video
                key={selectedReel.videoSrc}
                src={selectedReel.videoSrc}
                poster={selectedReel.posterSrc}
                controls
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full max-h-[82vh] object-contain"
              />
              <span className="absolute top-3 left-3 bg-black/70 border border-white/20 text-[#F5DE9C] px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider">
                HD Preview • Audio on Instagram
              </span>
            </div>

            {/* Right Couture Info */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#D4AF37] text-[10px] uppercase tracking-[0.25em] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{selectedReel.category} • {selectedReel.badge}</span>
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
                    Collaboration:{" "}
                    <span className="text-[#E5C175] font-medium">
                      {selectedReel.featuredCollab}
                    </span>
                  </p>
                )}

                <div className="p-3 rounded-xl bg-[#241B14] border border-[#3E3024] text-[11px] text-[#E8DCCB]">
                  Available to order in <strong>any colour, size, and cut</strong> at our Vakola, Santacruz East boutique in Mumbai.
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedReel(null);
                    onBookFitting();
                  }}
                  className="w-full bg-gradient-to-r from-[#C69A59] via-[#D4AF37] to-[#B38747] hover:brightness-110 text-[#140F0A] py-3 rounded-lg text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <span>Book Private Fitting for This Look</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={selectedReel.reelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border border-[#D4AF37]/60 hover:bg-[#D4AF37]/15 text-[#F5DE9C] py-3 rounded-lg text-xs uppercase tracking-widest font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Open Original Reel on Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
