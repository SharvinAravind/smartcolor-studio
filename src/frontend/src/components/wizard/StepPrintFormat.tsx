import { PRINT_FORMAT_OPTIONS } from "../../data/wizardData";
import { PrintFormat } from "../../types/book";

interface Props {
  selected: PrintFormat;
  onSelect: (format: PrintFormat) => void;
}

function PaperIcon({ format }: { format: PrintFormat }) {
  const isA4 = format === PrintFormat.a4;
  // A4 is narrower relative to height vs US Letter
  const width = isA4 ? 56 : 60;
  const height = isA4 ? 80 : 77;

  return (
    <div
      className="relative mx-auto rounded border-2 border-current/30 bg-white/80"
      style={{ width, height }}
    >
      {/* Corner fold */}
      <div
        className="absolute top-0 right-0 w-4 h-4 border-l border-b border-current/30 bg-current/5"
        style={{ borderTopRightRadius: "0.25rem" }}
      />
      {/* Lines representing content */}
      <div className="p-2.5 pt-5 space-y-1.5">
        {[70, 85, 60, 75, 65].map((w) => (
          <div
            key={w}
            className="h-1 rounded-full bg-current/20"
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
    </div>
  );
}

export function StepPrintFormat({ selected, onSelect }: Props) {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          Choose print format
        </h2>
        <p className="text-muted-foreground text-lg">
          Both formats are print-ready and KDP compliant
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 max-w-lg mx-auto">
        {PRINT_FORMAT_OPTIONS.map((fmt, idx) => {
          const isSelected = selected === fmt.id;
          return (
            <button
              type="button"
              key={fmt.id}
              data-ocid={`wizard.format.item.${idx + 1}`}
              onClick={() => onSelect(fmt.id)}
              className={[
                "card-animate",
                `card-animate-${idx + 1}`,
                "group flex flex-col items-center gap-5 p-7 rounded-2xl border-2 transition-all duration-200 cursor-pointer w-full",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                isSelected
                  ? "border-coral bg-white shadow-card-selected scale-[1.02] text-coral"
                  : "border-border bg-white/80 shadow-card hover:shadow-card-hover hover:scale-[1.02] text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              <PaperIcon format={fmt.id} />
              <div className="text-center">
                <p
                  className={`font-display font-bold text-xl ${isSelected ? "text-coral" : "text-foreground"}`}
                >
                  {fmt.label}
                </p>
                <p
                  className={`text-sm font-mono mt-0.5 ${isSelected ? "text-coral/70" : "text-muted-foreground"}`}
                >
                  {fmt.subtitle}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {fmt.description}
                </p>
              </div>
              {isSelected && (
                <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-coral text-white flex items-center justify-center text-xs font-bold">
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
