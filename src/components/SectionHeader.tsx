interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <div className={`mb-10 max-w-2xl ${alignClass}`}>
      {label && (
        <span className={`section-label mb-3 inline-flex ${align === "center" ? "mx-auto" : ""}`}>
          {label}
        </span>
      )}
      <h2
        className={`font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            light ? "text-gray-300" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
