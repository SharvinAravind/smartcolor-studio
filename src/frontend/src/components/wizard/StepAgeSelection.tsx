import { AGE_TIERS } from "../../data/wizardData";
import type { AgeTier } from "../../types/wizard";

interface Props {
  selected: bigint | null;
  onSelect: (tier: AgeTier) => void;
}

// Each tier gets a rich gradient + glow color
const TIER_STYLES = [
  {
    gradient: "from-rose-100 via-pink-50 to-white",
    glow: "bg-rose-200",
    selectedBg: "from-rose-500 to-pink-500",
  },
  {
    gradient: "from-orange-100 via-amber-50 to-white",
    glow: "bg-orange-200",
    selectedBg: "from-orange-500 to-amber-400",
  },
  {
    gradient: "from-amber-100 via-yellow-50 to-white",
    glow: "bg-amber-200",
    selectedBg: "from-amber-500 to-yellow-400",
  },
  {
    gradient: "from-emerald-100 via-green-50 to-white",
    glow: "bg-emerald-200",
    selectedBg: "from-emerald-500 to-green-400",
  },
  {
    gradient: "from-teal-100 via-cyan-50 to-white",
    glow: "bg-teal-200",
    selectedBg: "from-teal-500 to-cyan-400",
  },
  {
    gradient: "from-indigo-100 via-violet-50 to-white",
    glow: "bg-indigo-200",
    selectedBg: "from-indigo-500 to-violet-400",
  },
];

export function StepAgeSelection({ selected, onSelect }: Props) {
  return (
    <div className="space-y-7">
      <div className="text-center space-y-2">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          How old is the reader?
        </h2>
        <p className="text-muted-foreground text-base">
          We'll tailor complexity, line thickness, and style to their age
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
        {AGE_TIERS.map((tier, idx) => {
          const isSelected = selected === tier.age;
          const style = TIER_STYLES[idx];
          return (
            <button
              type="button"
              key={tier.id}
              data-ocid={`wizard.age_tier.item.${tier.id}`}
              onClick={() => onSelect(tier)}
              className={[
                "card-animate",
                `card-animate-${idx + 1}`,
                "group relative flex flex-col items-center gap-2.5 pt-6 pb-5 px-3 rounded-2xl border-2 transition-all duration-250 cursor-pointer w-full overflow-hidden",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                isSelected
                  ? `bg-gradient-to-b ${style.selectedBg} border-transparent shadow-lg shadow-black/10`
                  : `bg-gradient-to-b ${style.gradient} border-border/70 shadow-card hover:shadow-card-hover hover:scale-[1.03] hover:border-border`,
              ].join(" ")}
            >
              {/* Glow circle behind emoji */}
              <div
                className={[
                  "w-14 h-14 rounded-full flex items-center justify-center transition-all duration-250",
                  isSelected ? "bg-white/20" : style.glow,
                ].join(" ")}
              >
                <span className="text-3xl leading-none">{tier.emoji}</span>
              </div>

              <div className="text-center">
                <p
                  className={[
                    "font-display font-extrabold text-base leading-tight",
                    isSelected ? "text-white" : tier.colorClass,
                  ].join(" ")}
                >
                  {tier.label}
                </p>
                <p
                  className={[
                    "text-xs mt-0.5 leading-snug",
                    isSelected ? "text-white/80" : "text-muted-foreground",
                  ].join(" ")}
                >
                  {tier.descriptor}
                </p>
              </div>

              {isSelected && (
                <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-white/30 text-white flex items-center justify-center text-[10px] font-bold backdrop-blur-sm">
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
