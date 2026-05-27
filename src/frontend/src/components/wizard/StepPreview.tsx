import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2 } from "lucide-react";
import {
  AGE_TIERS,
  COMPLEXITY_LABELS,
  SHADING_LABELS,
  THEME_OPTIONS,
} from "../../data/wizardData";
import { PrintFormat } from "../../types/book";
import type { WizardState } from "../../types/wizard";

interface Props {
  state: WizardState;
  isCreating: boolean;
  isLoadingRules: boolean;
  onConfirm: () => void;
}

function formatThemeLabel(theme: string | null): string {
  return THEME_OPTIONS.find((t) => t.id === theme)?.label ?? "—";
}

function formatThemeEmoji(theme: string | null): string {
  return THEME_OPTIONS.find((t) => t.id === theme)?.emoji ?? "?";
}

function formatAgeLabel(age: bigint | null): string {
  return AGE_TIERS.find((t) => t.age === age)?.label ?? "—";
}

function formatFormatLabel(f: PrintFormat): string {
  return f === PrintFormat.a4 ? "A4" : "US Letter";
}

function RuleBar({
  value,
  max = 7,
  label,
}: { value: number; max?: number; label: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs font-body text-muted-foreground">{label}</span>
        <span className="text-xs font-mono text-foreground font-semibold">
          {value.toFixed(1)}
        </span>
      </div>
      <div className="h-2.5 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-coral to-amber progress-fill"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

interface StatPillProps {
  count: number;
  label: string;
  emoji: string;
  colorClass: string;
  bgClass: string;
}

function StatPill({ count, label, emoji, colorClass, bgClass }: StatPillProps) {
  return (
    <div
      className={`flex flex-col items-center gap-1 px-4 py-3 rounded-2xl ${bgClass}`}
    >
      <span className="text-xl leading-none">{emoji}</span>
      <span
        className={`font-display font-extrabold text-2xl leading-none ${colorClass}`}
      >
        {count}
      </span>
      <span className="text-[11px] text-muted-foreground font-body">
        {label}
      </span>
    </div>
  );
}

function SamplePagePreview({ title }: { title: string }) {
  return (
    <div className="bg-white rounded-2xl border border-border p-6 shadow-card space-y-3 card-animate card-animate-4">
      <p className="text-xs font-body font-semibold text-muted-foreground uppercase tracking-wider pt-2">
        Sample page preview
      </p>

      {/* Simulated coloring book page */}
      <div className="relative bg-white rounded-xl overflow-hidden border-2 border-dashed border-border/60 mx-auto max-w-xs">
        {/* Page header */}
        <div className="px-5 pt-4 pb-2 text-center border-b border-dashed border-border/40">
          <p className="font-display font-bold text-sm text-foreground truncate">
            {title || "Your Coloring Page"}
          </p>
        </div>

        {/* SVG illustration area */}
        <div className="flex items-center justify-center py-6 px-4">
          <svg
            role="img"
            aria-labelledby="sample-page-title"
            width="180"
            height="160"
            viewBox="0 0 180 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <title id="sample-page-title">
              Sample coloring page illustration showing a star, flowers, sun and
              cloud
            </title>
            {/* Sun */}
            <circle
              cx="148"
              cy="28"
              r="16"
              stroke="#d4a853"
              strokeWidth="2"
              fill="none"
            />
            <line
              x1="148"
              y1="4"
              x2="148"
              y2="0"
              stroke="#d4a853"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="162"
              y1="8"
              x2="165"
              y2="5"
              stroke="#d4a853"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="170"
              y1="24"
              x2="174"
              y2="24"
              stroke="#d4a853"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="162"
              y1="38"
              x2="165"
              y2="41"
              stroke="#d4a853"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="148"
              y1="46"
              x2="148"
              y2="50"
              stroke="#d4a853"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="130"
              y1="24"
              x2="126"
              y2="24"
              stroke="#d4a853"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="134"
              y1="8"
              x2="131"
              y2="5"
              stroke="#d4a853"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="134"
              y1="38"
              x2="131"
              y2="41"
              stroke="#d4a853"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Star */}
            <path
              d="M90 20 L97 42 L120 42 L102 55 L109 77 L90 64 L71 77 L78 55 L60 42 L83 42 Z"
              stroke="#e07060"
              strokeWidth="2.5"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Flower 1 */}
            <line
              x1="30"
              y1="140"
              x2="30"
              y2="112"
              stroke="#5a9960"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <ellipse
              cx="30"
              cy="100"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
            />
            <ellipse
              cx="38"
              cy="108"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
              transform="rotate(90 38 108)"
            />
            <ellipse
              cx="30"
              cy="116"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
            />
            <ellipse
              cx="22"
              cy="108"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
              transform="rotate(90 22 108)"
            />
            <circle
              cx="30"
              cy="108"
              r="4"
              stroke="#d4a853"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Flower 2 */}
            <line
              x1="70"
              y1="140"
              x2="70"
              y2="112"
              stroke="#5a9960"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <ellipse
              cx="70"
              cy="100"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
            />
            <ellipse
              cx="78"
              cy="108"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
              transform="rotate(90 78 108)"
            />
            <ellipse
              cx="70"
              cy="116"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
            />
            <ellipse
              cx="62"
              cy="108"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
              transform="rotate(90 62 108)"
            />
            <circle
              cx="70"
              cy="108"
              r="4"
              stroke="#d4a853"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Flower 3 */}
            <line
              x1="110"
              y1="140"
              x2="110"
              y2="112"
              stroke="#5a9960"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <ellipse
              cx="110"
              cy="100"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
            />
            <ellipse
              cx="118"
              cy="108"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
              transform="rotate(90 118 108)"
            />
            <ellipse
              cx="110"
              cy="116"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
            />
            <ellipse
              cx="102"
              cy="108"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
              transform="rotate(90 102 108)"
            />
            <circle
              cx="110"
              cy="108"
              r="4"
              stroke="#d4a853"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Flower 4 */}
            <line
              x1="150"
              y1="140"
              x2="150"
              y2="112"
              stroke="#5a9960"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <ellipse
              cx="150"
              cy="100"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
            />
            <ellipse
              cx="158"
              cy="108"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
              transform="rotate(90 158 108)"
            />
            <ellipse
              cx="150"
              cy="116"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
            />
            <ellipse
              cx="142"
              cy="108"
              rx="5"
              ry="3"
              stroke="#e07060"
              strokeWidth="1.5"
              fill="none"
              transform="rotate(90 142 108)"
            />
            <circle
              cx="150"
              cy="108"
              r="4"
              stroke="#d4a853"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Cloud */}
            <g opacity="0.6">
              <path
                d="M18 52 Q18 44 26 44 Q28 38 36 40 Q40 34 48 38 Q54 34 58 40 Q64 38 64 46 Q68 48 66 54 Z"
                stroke="#7aa5c0"
                strokeWidth="1.5"
                fill="none"
                strokeLinejoin="round"
              />
            </g>
            {/* Ground */}
            <path
              d="M10 142 Q45 138 90 142 Q135 146 170 142"
              stroke="#5a9960"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* "Color me!" label */}
        <div className="px-5 pb-3 pt-1 border-t border-dashed border-border/40 flex items-center justify-between">
          <p className="text-[11px] font-body text-muted-foreground italic">
            Color me!
          </p>
          <p className="text-[11px] font-mono text-muted-foreground">Page 1</p>
        </div>
      </div>

      <p className="text-xs text-center text-muted-foreground pb-1">
        Visual sample — actual pages adapt to selected age &amp; theme
      </p>
    </div>
  );
}

export function StepPreview({
  state,
  isCreating,
  isLoadingRules,
  onConfirm,
}: Props) {
  const {
    selectedAge,
    selectedTheme,
    pageCount,
    includePuzzles,
    includeTracing,
    includeCertificate,
    printFormat,
    ageRules,
    bookTitle,
    childName,
    dedication,
    activityStepByStep,
    activityShading,
    activityCreativeChallenge,
    activityColorByNumber,
  } = state;

  // Estimate section counts
  let coloringPages = pageCount;
  let puzzlePages = 0;
  let tracingPages = 0;
  if (includePuzzles) {
    puzzlePages = Math.round(pageCount * 0.2);
    coloringPages -= puzzlePages;
  }
  if (includeTracing) {
    tracingPages = Math.round(pageCount * 0.15);
    coloringPages -= tracingPages;
  }
  if (includeCertificate) {
    coloringPages -= 1;
  }
  coloringPages = Math.max(0, coloringPages);

  const themeEmoji = formatThemeEmoji(selectedTheme);
  const themeLabel = formatThemeLabel(selectedTheme);
  const ageLabel = formatAgeLabel(selectedAge);

  const activeActivities = [
    activityCreativeChallenge && {
      label: "Creative Challenges",
      emoji: "🎨",
      color: "bg-orange-50 text-coral border-coral/20",
    },
    activityColorByNumber && {
      label: "Color-by-Number",
      emoji: "🔢",
      color: "bg-blue-50 text-blue-600 border-blue-200",
    },
    activityStepByStep && {
      label: "Step-by-Step",
      emoji: "📐",
      color: "bg-teal-50 text-teal border-teal/20",
    },
    activityShading && {
      label: "Shading",
      emoji: "✏️",
      color: "bg-violet-50 text-violet border-violet/20",
    },
  ].filter(Boolean) as { label: string; emoji: string; color: string }[];

  const sampleTitle = bookTitle || `${themeLabel} Coloring Book`;

  return (
    <div className="space-y-6">
      {/* Hero banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-coral via-orange-400 to-amber p-6 text-white card-animate card-animate-1">
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full bg-white/10" />
        <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/10" />
        <div className="absolute top-1/2 right-16 w-12 h-12 rounded-full bg-white/15 -translate-y-1/2" />

        <div className="relative flex items-center gap-5">
          {/* Giant emoji */}
          <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0 shadow-lg">
            <span className="text-5xl leading-none">{themeEmoji}</span>
          </div>

          <div>
            <p className="text-white/70 text-sm font-body mb-0.5">
              Your coloring book
            </p>
            <h2 className="font-display font-extrabold text-2xl leading-tight">
              {themeLabel} · {ageLabel}
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center gap-1 bg-white/20 rounded-full px-3 py-0.5 text-sm font-body font-medium backdrop-blur-sm">
                📄 {formatFormatLabel(printFormat)}
              </span>
              <span className="inline-flex items-center gap-1 bg-white/20 rounded-full px-3 py-0.5 text-sm font-body font-medium backdrop-blur-sm">
                📚 {pageCount} pages
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Book Details card */}
      <div className="bg-white rounded-2xl border border-border shadow-card p-6 space-y-4 card-animate card-animate-2">
        <p className="text-xs font-body font-semibold text-muted-foreground uppercase tracking-wider pt-2">
          Book details
        </p>

        {/* Title */}
        <div>
          <h3 className="font-display font-extrabold text-xl text-foreground leading-tight">
            {bookTitle || `${themeLabel} Coloring Book`}
          </h3>
          {!bookTitle && (
            <p className="text-xs text-muted-foreground italic mt-0.5">
              Add a book title in the previous step to personalise
            </p>
          )}
        </div>

        {/* Child name */}
        {childName && (
          <div className="flex items-center gap-2">
            <span className="text-base">👤</span>
            <span className="font-body text-sm text-foreground">
              For <span className="font-semibold text-coral">{childName}</span>
            </span>
          </div>
        )}

        {/* Dedication */}
        {dedication && (
          <blockquote className="border-l-2 border-coral/40 pl-3 italic text-sm text-muted-foreground line-clamp-2">
            {dedication}
          </blockquote>
        )}

        {/* Activity badges */}
        {activeActivities.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-body font-semibold text-muted-foreground uppercase tracking-wide">
              Learning activities
            </p>
            <div className="flex flex-wrap gap-2">
              {activeActivities.map((act) => (
                <span
                  key={act.label}
                  className={`inline-flex items-center gap-1.5 text-xs font-body font-semibold border rounded-full px-3 py-1 ${act.color}`}
                >
                  {act.emoji} {act.label}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Page breakdown */}
      <div className="bg-white rounded-2xl border border-border shadow-card p-6 card-animate card-animate-3">
        <p className="text-xs font-body font-semibold text-muted-foreground uppercase tracking-wider mb-4 pt-2">
          Page breakdown
        </p>
        <div className="flex gap-3 justify-center">
          <StatPill
            count={coloringPages}
            label="Coloring"
            emoji="🖍️"
            colorClass="text-coral"
            bgClass="bg-orange-50 flex-1"
          />
          {includePuzzles && (
            <StatPill
              count={puzzlePages}
              label="Puzzles"
              emoji="🧩"
              colorClass="text-teal"
              bgClass="bg-teal-50 flex-1"
            />
          )}
          {includeTracing && (
            <StatPill
              count={tracingPages}
              label="Tracing"
              emoji="✏️"
              colorClass="text-amber"
              bgClass="bg-amber-50 flex-1"
            />
          )}
          {includeCertificate && (
            <StatPill
              count={1}
              label="Certificate"
              emoji="🏆"
              colorClass="text-violet"
              bgClass="bg-violet-50 flex-1"
            />
          )}
        </div>
      </div>

      {/* Adaptive rules */}
      <div className="bg-white rounded-2xl border border-border shadow-card p-6 space-y-4 card-animate card-animate-4">
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs font-body font-semibold text-muted-foreground uppercase tracking-wider">
            Adaptive design rules
          </p>
          <Badge variant="secondary" className="text-[10px] font-mono">
            {ageLabel}
          </Badge>
        </div>

        {isLoadingRules ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-8 w-full rounded-xl" />
            ))}
          </div>
        ) : ageRules ? (
          <div className="space-y-4">
            {/* Pill grid */}
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                {
                  label: "Complexity",
                  value:
                    COMPLEXITY_LABELS[Number(ageRules.complexity)] ??
                    `Level ${ageRules.complexity}`,
                },
                {
                  label: "Shading",
                  value: SHADING_LABELS[Number(ageRules.shadingLevel)] ?? "—",
                },
                { label: "Puzzle type", value: ageRules.puzzleType },
                { label: "Font size", value: `${String(ageRules.fontSize)}pt` },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-col gap-0.5 p-3 rounded-xl bg-muted/40"
                >
                  <span className="text-[10px] text-muted-foreground font-body uppercase tracking-wide">
                    {label}
                  </span>
                  <span className="font-display font-bold text-sm text-foreground capitalize leading-snug">
                    {value}
                  </span>
                </div>
              ))}
            </div>
            {/* Bars */}
            <div className="space-y-3 pt-1">
              <RuleBar
                value={ageRules.lineThickness}
                max={7}
                label="Line thickness"
              />
              <RuleBar
                value={ageRules.layoutDensity * 10}
                max={10}
                label="Layout density"
              />
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground italic">
            Rules not available
          </p>
        )}
      </div>

      {/* Sample page preview */}
      <SamplePagePreview title={sampleTitle} />

      {/* CTA */}
      <div className="pt-1 pb-2 card-animate card-animate-5">
        <Button
          data-ocid="wizard.confirm.primary_button"
          onClick={onConfirm}
          disabled={isCreating}
          size="lg"
          className="w-full rounded-2xl py-7 font-display font-extrabold text-lg bg-gradient-to-r from-coral to-orange-400 hover:from-coral/90 hover:to-orange-400/90 text-white shadow-xl shadow-coral/20 hover:shadow-2xl hover:shadow-coral/30 transition-all duration-200 hover:scale-[1.01] border-0"
        >
          {isCreating ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Creating your book…
            </>
          ) : (
            <>
              Generate Book
              <span className="ml-2 text-xl">🎨</span>
            </>
          )}
        </Button>
        <p className="text-center text-xs text-muted-foreground mt-3">
          Your book configuration will be saved instantly
        </p>
      </div>

      {isCreating && (
        <div
          data-ocid="wizard.loading_state"
          className="text-center text-sm text-muted-foreground animate-pulse"
        >
          Generating your age-adaptive book configuration…
        </div>
      )}
    </div>
  );
}
