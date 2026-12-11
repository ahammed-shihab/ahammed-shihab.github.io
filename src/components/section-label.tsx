type SectionLabelProps = {
  index: string;
  title: string;
};

/**
 * Sticky editorial marker that opens each section.
 * Replaces the centred "01 — About" kicker + heading pattern.
 */
export default function SectionLabel({ index, title }: SectionLabelProps) {
  return (
    <div className="lg:sticky lg:top-28">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] leading-none tracking-[0.18em] text-accent">
          {index}
        </span>
        <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
        <span className="eyebrow">{title}</span>
      </div>
    </div>
  );
}
