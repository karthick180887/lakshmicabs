import Link from "next/link";

interface ServiceCardProps {
  name: string;
  description: string;
  benefits?: string[];
  icon: string;
  href: string;
}

export function ServiceCard({ name, description, benefits, icon, href }: ServiceCardProps) {
  return (
    <Link href={href} className="card block p-6 group no-underline">
      <div className="w-14 h-14 bg-gradient-to-br from-brand-muted to-emerald-100 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:from-brand group-hover:to-brand-dark group-hover:scale-110 transition-all duration-300 shadow-sm">
        <span className="group-hover:grayscale-0 transition-all">{icon}</span>
      </div>
      <h3 className="font-display font-bold text-navy text-lg mb-2 group-hover:text-brand transition-colors">{name}</h3>
      <p className="text-sm text-muted mb-4 leading-relaxed">{description}</p>
      {benefits && benefits.length > 0 && (
        <ul className="space-y-1.5 mb-5">
          {benefits.slice(0, 3).map((b) => (
            <li key={b} className="text-xs text-muted flex items-start gap-2">
              <span className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-[10px] shrink-0 mt-0.5">✓</span>
              {b}
            </li>
          ))}
        </ul>
      )}
      <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand group-hover:gap-2 transition-all">
        Learn More
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </span>
    </Link>
  );
}
