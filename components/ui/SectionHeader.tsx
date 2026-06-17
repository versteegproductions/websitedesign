import AnimatedSection from "./AnimatedSection";

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  centered?: boolean;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  centered = true,
}: SectionHeaderProps) {
  return (
    <AnimatedSection className={centered ? "text-center" : ""}>
      <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-electric mb-4">
        {eyebrow}
      </span>
      <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </AnimatedSection>
  );
}
