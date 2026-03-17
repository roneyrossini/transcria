import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
  delay?: number;
}

export function PricingCard({
  name,
  price,
  period,
  description,
  features,
  popular,
  ctaText,
  delay = 0,
}: PricingCardProps) {
  return (
    <div
      className={`relative p-6 rounded-2xl border animate-fade-in ${
        popular
          ? "border-primary bg-primary text-primary-foreground shadow-xl"
          : "border-border bg-card"
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary-foreground text-primary text-xs font-semibold">
          Mais popular
        </div>
      )}
      <div className="mb-4">
        <h3 className="font-display font-bold text-lg mb-1">{name}</h3>
        <p className={`text-sm ${popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          {description}
        </p>
      </div>
      <div className="mb-6">
        <span className="text-3xl font-display font-bold">{price}</span>
        <span className={`text-sm ml-1 ${popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          / {period}
        </span>
      </div>
      <ul className="space-y-3 mb-6">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm">
            <Check className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={2} />
            {feature}
          </li>
        ))}
      </ul>
      <button
        className={`w-full py-2.5 rounded-xl text-sm font-medium transition-opacity hover:opacity-90 ${
          popular
            ? "bg-primary-foreground text-primary"
            : "bg-primary text-primary-foreground"
        }`}
      >
        {ctaText}
      </button>
    </div>
  );
}
