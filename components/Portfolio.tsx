"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import AnimatedSection from "./ui/AnimatedSection";
import SectionHeader from "./ui/SectionHeader";

const categories = ["Alle", "E-commerce", "Corporate", "Landing Page", "SaaS"];

const projects = [
  {
    id: 1,
    title: "Luxe Mode Webshop",
    category: "E-commerce",
    description: "High-end fashion store met naadloze checkout en product-configurator.",
    tags: ["Next.js", "Shopify", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    color: "from-electric/20 to-violet/20",
  },
  {
    id: 2,
    title: "SaaS Dashboard",
    category: "SaaS",
    description: "Intuïtief analytics-platform met real-time data en dark mode.",
    tags: ["React", "TypeScript", "Tailwind"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    color: "from-violet/20 to-electric/20",
  },
  {
    id: 3,
    title: "Architectuur Bureau",
    category: "Corporate",
    description: "Minimalistische portfolio met grote beelden en vloeiende transities.",
    tags: ["Next.js", "GSAP", "Headless CMS"],
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    color: "from-electric/20 to-violet-light/20",
  },
  {
    id: 4,
    title: "Product Launch Page",
    category: "Landing Page",
    description: "Conversiegerichte lancering met countdown, testimonials en video-hero.",
    tags: ["Next.js", "Framer Motion", "Tailwind"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    color: "from-violet-light/20 to-electric/20",
  },
  {
    id: 5,
    title: "Restaurant & Catering",
    category: "Corporate",
    description: "Sfeervol ontwerp met online reserveringssysteem en dynamisch menu.",
    tags: ["Next.js", "Stripe", "Sanity CMS"],
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    color: "from-electric/20 to-violet/20",
  },
  {
    id: 6,
    title: "Tech Startup",
    category: "Landing Page",
    description: "Moderne startup-pagina met animated features en investeerder-sectie.",
    tags: ["React", "Three.js", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80",
    color: "from-violet/20 to-electric/20",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Alle");

  const filtered =
    activeCategory === "Alle"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="werk" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Ons werk"
          title={
            <>
              Projecten die{" "}
              <span className="text-gradient">spreken</span> voor zichzelf
            </>
          }
          description="Een selectie van recente projecten. Elk project is maatwerk — van concept tot pixel-perfect eindresultaat."
        />

        {/* Category filter */}
        <AnimatedSection delay={0.15} className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-electric text-white shadow-glow-sm"
                  : "glass text-slate-400 hover:text-white border border-white/5 hover:border-electric/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        {/* Projects grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <AnimatedSection key={project.id} delay={i * 0.07}>
                <ProjectCard project={project} />
              </AnimatedSection>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer glass border border-white/5 hover:border-electric/20 transition-all duration-300"
      style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Overlay on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-80 transition-opacity duration-300`} />

        {/* Arrow icon */}
        <div className="absolute top-4 right-4 p-2 rounded-full bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <ArrowUpRight size={16} className="text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <span className="text-xs font-medium text-electric tracking-wide uppercase">
            {project.category}
          </span>
        </div>
        <h3 className="font-display text-lg font-semibold text-white mb-2">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-slate-400 border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
