"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import CTAButton from "@/components/landing_page/CTAButton";
import { IMAGES } from "@/data/products";

interface InfoBlock {
  badge: string;
  title: string;
  paragraphs: string[];
  image: string;
  alt: string;
  cta: { label: string; href: string; variant: "solid" | "outline" };
  /** Flip the image to the left on large screens. */
  reversed?: boolean;
  dark?: boolean;
}

const BLOCKS: InfoBlock[] = [
  {
    badge: "MANUFACTURING",
    title: "What we make",
    paragraphs: [
      "Carapace manufactures precision-engineered corrugated packaging, integrating board conversion, printing and finishing under one roof. This ensures consistent quality, specifications and structural integrity across large-scale production.",
      "We work with FSC-certified and post-consumer recycled kraft, selecting grades suited to each application. Our material choices are guided by strength, durability, product protection and responsible resource utilisation.",
      "Our in-house structural designers develop custom corrugated boxes, protective inserts and display units tailored to product dimensions and functional requirements. Each solution balances structural performance, transportation efficiency and shelf presentation.",
    ],
    image: IMAGES.factory,
    alt: "Corrugated board being converted on the plant floor",
    cta: { label: "Get a Custom Quote", href: "/contact", variant: "solid" },
  },
  {
    badge: "DESIGN & CUSTOMISATION",
    title: "Standard, bespoke, or inner packaging",
    paragraphs: [
      "Standard RSC cartons offer a cost-effective packaging solution, but excess internal space can increase void-fill requirements, dimensional freight costs and the risk of product damage during transit.",
      "Stock sizes reduce tooling costs and support shorter lead times. Custom die-cut boxes are engineered to precise product dimensions, optimising space utilisation, minimising filler requirements and improving transit protection. Tailored inserts further enhance product security and presentation.",
      "We compare both options against production costs, tooling investments and break-even volumes, enabling informed decisions based on packaging performance and long-term cost efficiency.",
    ],
    image: IMAGES.boxBlank,
    alt: "Printed die-cut corrugated blank before folding",
    cta: { label: "Request a Free CAD Sample", href: "/contact", variant: "outline" },
    reversed: true,
  },
  {
    badge: "PRINT & FINISHING",
    title: "Branding that survives the supply chain",
    paragraphs: [
      "Up to six-colour flexographic printing for shipping cartons and four-colour offset litho lamination for retail-facing packaging, with matt or gloss finishes, spot UV, embossing, debossing and foil detailing.",
      "Our standard print runs use water-based and soy-based inks, preserving the recyclability of corrugated packaging.",
      "Variable-data printing accommodates barcodes, batch codes, sequential numbering and QR codes, enabling product identification and traceability throughout the supply chain, from production to final delivery.",
    ],
    image: IMAGES.pressInk,
    alt: "Industrial printing press running packaging artwork",
    cta: { label: "Explore Print Options", href: "/services", variant: "solid" },
  },
  {
    badge: "SUSTAINABILITY",
    title: "Designed for Recyclability",
    paragraphs: [
      "Corrugated board is among the most widely recovered packaging materials globally, with recyclability largely influenced by its composition and the use of plastic films, foam and mixed-material laminates.",
      "Our sustainable packaging approach prioritises recyclable alternatives, including paper-based void fill, honeycomb and moulded pulp in place of EPS. Corrugated inserts are designed to complement the outer carton, supporting material consistency and easier recycling.",
      "Where applications require barrier protection or cold-chain insulation, we specify suitable coatings and liners, prioritising material recovery and recyclability.",
    ],
    image: IMAGES.boxRecycle,
    alt: "Corrugated box carrying a recycling mark",
    cta: { label: "See Our Eco Range", href: "/product?category=eco-innovations", variant: "outline" },
    reversed: true,
    dark: true,
  },
];

export const ProductInfoSections: React.FC = () => {
  return (
    <div className="w-full bg-white font-urbanist select-none">
      {BLOCKS.map((block, index) => (
        <section
          key={block.title}
          className={`w-full py-16 sm:py-24 md:py-28 ${
            block.dark
              ? "bg-[#f8f8f8] border-t border-b border-slate-200/60"
              : "border-t border-slate-100"
          }`}
        >
          <div className="w-full max-w-[1500px] mx-auto px-6 md:px-16 lg:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Copy */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`lg:col-span-6 ${
                  block.reversed ? "order-1 lg:order-2" : ""
                }`}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-3.5 h-3.5 rounded-full border-[2.5px] border-orange-600 flex items-center justify-center shrink-0">
                    <div className="w-1 h-1 rounded-full bg-orange-600" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {block.badge}
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1c1817] mb-6 leading-tight">
                  {block.title}
                </h2>

                <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed font-normal mb-8">
                  {block.paragraphs.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>

                <CTAButton
                  label={block.cta.label}
                  href={block.cta.href}
                  variant={block.cta.variant}
                  size="md"
                  {...(block.cta.variant === "outline"
                    ? { textColor: "text-[#1c1817]", iconColor: "text-[#1c1817]" }
                    : {})}
                />
              </motion.div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className={`lg:col-span-6 ${
                  block.reversed ? "order-2 lg:order-1" : ""
                }`}
              >
                <div className="relative w-full aspect-[3/2] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg border border-gray-200/80 bg-slate-100">
                  <Image
                    src={`${block.image}?auto=format&fit=crop&w=1200&q=72`}
                    alt={block.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default ProductInfoSections;
