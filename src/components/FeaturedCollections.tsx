"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Eye, Sparkles } from "lucide-react";

export interface CollectionItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  image: string;
  details: string;
  priceTag?: string;
  reelUrl?: string;
  objectPosition?: string;
}

interface FeaturedCollectionsProps {
  onSelectItem: (item: CollectionItem) => void;
}

export default function FeaturedCollections({
  onSelectItem,
}: FeaturedCollectionsProps) {
  const [activeTab, setActiveTab] = useState<string>("all");

  const collections: CollectionItem[] = [
    {
      id: "bridal",
      title: "Royal Bridal Collection",
      category: "bridal",
      tagline: "Crimson Velvet, Burgundy & Antique Zardozi",
      image: "/images/bridal-collection.jpg",
      objectPosition: "center top",
      details:
        "Heavily hand-embroidered velvet and silk lehengas with antique zardozi, dabka, and emerald-kundan styling. Inspired by our top-performing @almas.bridal.gallery crimson veil and royal maroon edits.",
      priceTag: "Signature Piece",
      reelUrl: "https://www.instagram.com/reel/DhUtR3XBPR3/",
    },
    {
      id: "nikah",
      title: "Ivory & Nikah Edit",
      category: "nikah",
      tagline: "Timeless Ivory, Silver & Pearl-Cuff Couture",
      image: "/images/journal-trends.jpg",
      objectPosition: "center top",
      details:
        "Serene ivory and champagne Nikah ensembles intricately finished with silver zardozi, resham, and pearl-trimmed cuffs. Available custom-tailored in any colour, size, and cut.",
      priceTag: "Bespoke Nikah",
      reelUrl: "https://www.instagram.com/reel/Dhj5lzoSetq/",
    },
    {
      id: "dupatta-craft",
      title: "Heirloom Dupattas",
      category: "craft",
      tagline: "Champagne Tissue Silk & Kiran Fringe Borders",
      image: "/images/reels/reel-champagne-fringe.jpg",
      objectPosition: "center center",
      details:
        "Featured in our viral 14.1K-likes Instagram reel — dense antique gold floral zardozi, shimmering sequins, and delicate gold-pearl kiran fringe tassels handcrafted to frame your bridal silhouette.",
      priceTag: "Viral • 14.1K Likes",
      reelUrl: "https://www.instagram.com/reel/DhU0oOetolJ/",
    },
    {
      id: "mumbai-edit",
      title: "Exclusively Bridal Mumbai",
      category: "bridal",
      tagline: "Real Boutique Shoot • Deep Burgundy & Blush Veil",
      image: "/images/reels/real-mumbai-burgundy.jpg",
      objectPosition: "center top",
      details:
        "Direct from our Vakola, Santacruz East bridal gallery: rich burgundy velvet worked in gold and silver botanical embroidery paired with a scalloped blush net veil.",
      priceTag: "Mumbai Boutique",
      reelUrl: "https://www.instagram.com/reel/Dhj5wUVO6Mg/",
    },
    {
      id: "reception",
      title: "Reception & Sangeet",
      category: "reception",
      tagline: "Blush Rose, Coral & Shimmering Champagne Gowns",
      image: "/images/reception-collection.jpg",
      objectPosition: "center top",
      details:
        "Contemporary evening gowns and flared lehengas detailed with crystals, sequins, and scalloped embroidered dupattas for reception nights, walima, and family celebrations.",
      priceTag: "Haute Couture",
      reelUrl: "https://www.instagram.com/reel/DhX1Swnhhqp/",
    },
    {
      id: "groom",
      title: "Groom Collection",
      category: "groom",
      tagline: "Regal Sherwanis, Safas & Royal Brocades",
      image: "/images/groom-collection.jpg",
      objectPosition: "center top",
      details:
        "Raw silk and brocade sherwanis paired with hand-tied safas, embroidered stoles, and bespoke coordination with your bride's lehenga palette.",
      priceTag: "Master Crafted",
    },
  ];

  const tabs = [
    { id: "all", label: "All Collections" },
    { id: "bridal", label: "Bridal" },
    { id: "nikah", label: "Ivory & Nikah" },
    { id: "craft", label: "Dupatta Craft" },
    { id: "reception", label: "Reception & Sangeet" },
    { id: "groom", label: "Groom" },
  ];

  const filtered =
    activeTab === "all"
      ? collections
      : collections.filter((c) => c.category === activeTab);

  return (
    <section id="collections" className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading with decorative gold divider lines */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center space-x-4 mb-3">
            <span className="w-12 sm:w-20 h-[1px] bg-[#C69A59]" />
            <h2 className="font-cinzel text-xl sm:text-2xl md:text-3xl uppercase tracking-[0.22em] text-[#1F1B17] font-normal">
              Featured Collections
            </h2>
            <span className="w-12 sm:w-20 h-[1px] bg-[#C69A59]" />
          </div>
          <p className="text-xs sm:text-sm text-[#776F64] tracking-wider uppercase font-light">
            Exquisite Handcrafted Ensembles • Custom Colour, Size &amp; Cut
          </p>
        </div>

        {/* Active Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.16em] transition-all border ${
                activeTab === tab.id
                  ? "bg-[#1E1915] text-[#F5DE9C] border-[#1E1915] font-semibold shadow-sm"
                  : "bg-white/80 text-[#4B4238] border-[#DFD2BE] hover:border-[#C69A59] hover:text-[#9A6F2E]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Responsive 3 Column Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-6 lg:gap-8">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="group cursor-pointer flex flex-col bg-[#FAF7F2] border border-[#E5DAC8] transition-all duration-500 hover:shadow-2xl hover:border-[#C69A59] hover:-translate-y-1.5"
            >
              {/* Image Container with Luxury Aspect Ratio */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#ECE4D8]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ objectPosition: item.objectPosition || "center" }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                />

                {item.priceTag && (
                  <div className="absolute top-3 left-3 bg-[#1B1714]/85 backdrop-blur-sm text-[#F5DE9C] px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold border border-[#D4AF37]/45 flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
                    <span>{item.priceTag}</span>
                  </div>
                )}

                {/* Hover Quick View Overlay */}
                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-white/95 backdrop-blur-sm text-[#26211C] px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium flex items-center gap-1.5 shadow-md">
                    <Eye className="w-3.5 h-3.5" />
                    Quick View
                  </span>
                </div>
              </div>

              {/* Bottom Action Bar Button */}
              <div className="border-t border-[#E5DAC8] bg-[#F9F5EE] py-4 px-5 flex flex-col items-center justify-center transition-colors duration-300 group-hover:bg-[#C69A59]">
                <span className="text-xs sm:text-sm font-serif tracking-[0.12em] uppercase text-[#2B2520] group-hover:text-white transition-colors duration-300 flex items-center gap-2">
                  <span>{item.title}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="text-[11px] text-[#7A7064] group-hover:text-[#FAF7F2]/90 font-light mt-0.5 line-clamp-1">
                  {item.tagline}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
