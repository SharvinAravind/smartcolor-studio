import { THEME_OPTIONS } from "../../data/wizardData";

interface Props {
  selected: string | null;
  onSelect: (theme: string) => void;
}

const THEME_GRADIENTS = [
  {
    gradient: "from-emerald-100 via-green-50 to-white",
    glow: "bg-emerald-200",
    selectedBg: "from-emerald-500 to-teal-400",
  },
  {
    gradient: "from-sky-100 via-blue-50 to-white",
    glow: "bg-sky-200",
    selectedBg: "from-sky-500 to-blue-400",
  },
  {
    gradient: "from-lime-100 via-green-50 to-white",
    glow: "bg-lime-200",
    selectedBg: "from-lime-500 to-emerald-400",
  },
  {
    gradient: "from-violet-100 via-purple-50 to-white",
    glow: "bg-violet-200",
    selectedBg: "from-violet-500 to-purple-400",
  },
  {
    gradient: "from-yellow-100 via-lime-50 to-white",
    glow: "bg-yellow-200",
    selectedBg: "from-yellow-500 to-lime-400",
  },
  {
    gradient: "from-indigo-100 via-blue-50 to-white",
    glow: "bg-indigo-200",
    selectedBg: "from-indigo-500 to-blue-600",
  },
  {
    gradient: "from-cyan-100 via-sky-50 to-white",
    glow: "bg-cyan-200",
    selectedBg: "from-cyan-500 to-sky-400",
  },
  {
    gradient: "from-teal-100 via-emerald-50 to-white",
    glow: "bg-teal-200",
    selectedBg: "from-teal-500 to-emerald-500",
  },
  {
    gradient: "from-amber-100 via-yellow-50 to-white",
    glow: "bg-amber-200",
    selectedBg: "from-amber-500 to-yellow-400",
  },
  {
    gradient: "from-rose-100 via-pink-50 to-white",
    glow: "bg-rose-200",
    selectedBg: "from-rose-500 to-pink-400",
  },
];

export function StepThemeSelection({ selected, onSelect }: Props) {
  return (
    <div className="space-y-7">
      <div className="text-center space-y-2">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          Choose a theme
        </h2>
        <p className="text-muted-foreground text-base">
          Each theme has its own unique world of illustrations — no mixing!
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {THEME_OPTIONS.map((theme, idx) => {
          const isSelected = selected === theme.id;
          const style = THEME_GRADIENTS[idx % THEME_GRADIENTS.length];
          return (
            <button
              type="button"
              key={theme.id}
              data-ocid={`wizard.theme.item.${idx + 1}`}
              onClick={() => onSelect(theme.id)}
              className={[
                "card-animate",
                `card-animate-${Math.min(idx + 1, 6)}`,
                "group relative flex flex-col items-center gap-2 pt-5 pb-4 px-2 rounded-2xl border-2 transition-all duration-250 cursor-pointer w-full overflow-hidden",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                isSelected
                  ? `bg-gradient-to-b ${style.selectedBg} border-transparent shadow-lg shadow-black/10`
                  : `bg-gradient-to-b ${style.gradient} border-border/70 shadow-card hover:shadow-card-hover hover:scale-[1.04] hover:border-border`,
              ].join(" ")}
            >
              {/* Glow circle behind emoji */}
              <div
                className={[
                  "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-250",
                  isSelected ? "bg-white/20" : style.glow,
                ].join(" ")}
              >
                <span className="text-3xl leading-none">{theme.emoji}</span>
              </div>

              <div className="text-center">
                <p
                  className={[
                    "font-display font-extrabold text-sm leading-tight",
                    isSelected ? "text-white" : theme.colorClass,
                  ].join(" ")}
                >
                  {theme.label}
                </p>
                <p
                  className={[
                    "text-xs mt-0.5 line-clamp-2",
                    isSelected ? "text-white/80" : "text-muted-foreground",
                  ].join(" ")}
                >
                  {theme.description}
                </p>
              </div>

              {isSelected && (
                <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-white/30 text-white flex items-center justify-center text-[10px] font-bold backdrop-blur-sm">
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 text-center text-sm text-teal-700 font-semibold">
          ✅ Selected: {THEME_OPTIONS.find((t) => t.id === selected)?.label} —
          all illustrations will be exclusively from this theme
        </div>
      )}
    </div>
  );
}
