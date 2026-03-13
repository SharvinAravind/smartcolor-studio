import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { BORDER_STYLES, PAGE_COUNT_OPTIONS } from "../../data/wizardData";

interface Props {
  pageCount: number;
  includePuzzles: boolean;
  includeTracing: boolean;
  includeCertificate: boolean;
  selectedAge: bigint | null;
  selectedBorder: string;
  bookTitle: string;
  childName: string;
  teacherName: string;
  dedication: string;
  specialInstructions: string;
  activityStepByStep: boolean;
  activityShading: boolean;
  activityCreativeChallenge: boolean;
  activityColorByNumber: boolean;
  onPageCountChange: (count: number) => void;
  onPuzzlesChange: (val: boolean) => void;
  onTracingChange: (val: boolean) => void;
  onCertificateChange: (val: boolean) => void;
  onBorderChange: (val: string) => void;
  onBookTitleChange: (val: string) => void;
  onChildNameChange: (val: string) => void;
  onTeacherNameChange: (val: string) => void;
  onDedicationChange: (val: string) => void;
  onSpecialInstructionsChange: (val: string) => void;
  onActivityStepByStepChange: (val: boolean) => void;
  onActivityShadingChange: (val: boolean) => void;
  onActivityCreativeChallengeChange: (val: boolean) => void;
  onActivityColorByNumberChange: (val: boolean) => void;
}

const ageNum = (age: bigint | null): number => (age === null ? 0 : Number(age));

function BorderPreview({ borderStyle }: { borderStyle: string }) {
  const size = 36;
  const stroke = "#1a1a1a";
  const pad = 4;

  switch (borderStyle) {
    case "plain_thin":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <rect
            x={pad}
            y={pad}
            width={size - pad * 2}
            height={size - pad * 2}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
            rx="2"
          />
        </svg>
      );
    case "plain_thick":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <rect
            x={pad}
            y={pad}
            width={size - pad * 2}
            height={size - pad * 2}
            fill="none"
            stroke={stroke}
            strokeWidth="4"
            rx="2"
          />
        </svg>
      );
    case "dotted":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <rect
            x={pad}
            y={pad}
            width={size - pad * 2}
            height={size - pad * 2}
            fill="none"
            stroke={stroke}
            strokeWidth="2"
            strokeDasharray="2 3"
            rx="2"
          />
        </svg>
      );
    case "dashed":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <rect
            x={pad}
            y={pad}
            width={size - pad * 2}
            height={size - pad * 2}
            fill="none"
            stroke={stroke}
            strokeWidth="2"
            strokeDasharray="6 3"
            rx="2"
          />
        </svg>
      );
    case "double_line":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <rect
            x={pad}
            y={pad}
            width={size - pad * 2}
            height={size - pad * 2}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect
            x={pad + 3}
            y={pad + 3}
            width={size - pad * 2 - 6}
            height={size - pad * 2 - 6}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
        </svg>
      );
    case "stars":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <rect
            x={pad}
            y={pad}
            width={size - pad * 2}
            height={size - pad * 2}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          {[
            [pad, pad],
            [size - pad, pad],
            [pad, size - pad],
            [size - pad, size - pad],
          ].map(([cx, cy]) => (
            <path
              key={`star-${cx}-${cy}`}
              d={`M${cx} ${cy - 4} L${cx + 1.2} ${cy - 1} L${cx + 4} ${cy - 1} L${cx + 2} ${cy + 1} L${cx + 2.4} ${cy + 4} L${cx} ${cy + 2} L${cx - 2.4} ${cy + 4} L${cx - 2} ${cy + 1} L${cx - 4} ${cy - 1} L${cx - 1.2} ${cy - 1} Z`}
              fill={stroke}
            />
          ))}
        </svg>
      );
    case "hearts":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <rect
            x={pad}
            y={pad}
            width={size - pad * 2}
            height={size - pad * 2}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          {[
            [size / 2, pad - 1],
            [pad - 1, size / 2],
            [size - pad + 1, size / 2],
            [size / 2, size - pad + 1],
          ].map(([cx, cy]) => (
            <path
              key={`heart-${cx}-${cy}`}
              d={`M${cx} ${(cy as number) + 3} Q${(cx as number) - 4} ${(cy as number) - 4} ${cx} ${cy} Q${(cx as number) + 4} ${(cy as number) - 4} ${cx} ${(cy as number) + 3} Z`}
              fill={stroke}
            />
          ))}
        </svg>
      );
    case "polka_dots":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <rect
            x={pad}
            y={pad}
            width={size - pad * 2}
            height={size - pad * 2}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          {[pad + 2, size / 2, size - pad - 2].flatMap((cx) =>
            [pad + 2, size / 2, size - pad - 2].map((cy) =>
              cx === size / 2 && cy === size / 2 ? null : (
                <circle
                  key={`${cx}-${cy}`}
                  cx={cx}
                  cy={cy}
                  r="2"
                  fill={stroke}
                />
              ),
            ),
          )}
        </svg>
      );
    case "zigzag":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <polyline
            points={`${pad},${pad} ${pad + 3},${pad + 3} ${pad + 6},${pad} ${pad + 9},${pad + 3} ${pad + 12},${pad} ${pad + 15},${pad + 3} ${pad + 18},${pad} ${pad + 21},${pad + 3} ${pad + 24},${pad}`}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <polyline
            points={`${pad},${size - pad} ${pad + 3},${size - pad - 3} ${pad + 6},${size - pad} ${pad + 9},${size - pad - 3} ${pad + 12},${size - pad} ${pad + 15},${size - pad - 3} ${pad + 18},${size - pad} ${pad + 21},${size - pad - 3} ${pad + 24},${size - pad}`}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <line
            x1={pad}
            y1={pad}
            x2={pad}
            y2={size - pad}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <line
            x1={size - pad}
            y1={pad}
            x2={size - pad}
            y2={size - pad}
            stroke={stroke}
            strokeWidth="1.5"
          />
        </svg>
      );
    case "scalloped":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <path
            d={`M${pad},${pad + 4} Q${pad + 4},${pad} ${pad + 8},${pad + 4} Q${pad + 12},${pad} ${pad + 16},${pad + 4} Q${pad + 20},${pad} ${pad + 24},${pad + 4}`}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d={`M${pad},${size - pad - 4} Q${pad + 4},${size - pad} ${pad + 8},${size - pad - 4} Q${pad + 12},${size - pad} ${pad + 16},${size - pad - 4} Q${pad + 20},${size - pad} ${pad + 24},${size - pad - 4}`}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <line
            x1={pad}
            y1={pad + 4}
            x2={pad}
            y2={size - pad - 4}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <line
            x1={size - pad}
            y1={pad + 4}
            x2={size - pad}
            y2={size - pad - 4}
            stroke={stroke}
            strokeWidth="1.5"
          />
        </svg>
      );
    case "flowers":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <rect
            x={pad}
            y={pad}
            width={size - pad * 2}
            height={size - pad * 2}
            fill="none"
            stroke={stroke}
            strokeWidth="1"
          />
          {[
            [pad, pad],
            [size - pad, pad],
            [pad, size - pad],
            [size - pad, size - pad],
            [size / 2, pad],
            [size / 2, size - pad],
          ].map(([cx, cy]) => (
            <g key={`flower-${cx}-${cy}`}>
              {[0, 60, 120, 180, 240, 300].map((deg) => {
                const r = (deg * Math.PI) / 180;
                return (
                  <ellipse
                    key={deg}
                    cx={(cx as number) + 3.5 * Math.cos(r)}
                    cy={(cy as number) + 3.5 * Math.sin(r)}
                    rx="1.5"
                    ry="2.5"
                    transform={`rotate(${deg} ${(cx as number) + 3.5 * Math.cos(r)} ${(cy as number) + 3.5 * Math.sin(r)})`}
                    fill={stroke}
                  />
                );
              })}
              <circle
                cx={cx as number}
                cy={cy as number}
                r="1.5"
                fill={stroke}
              />
            </g>
          ))}
        </svg>
      );
    case "bumps":
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <path
            d={`M${pad},${pad + 5} Q${pad + 5},${pad} ${pad + 10},${pad + 5} Q${pad + 15},${pad} ${pad + 20},${pad + 5} Q${pad + 25},${pad} ${size - pad},${pad + 5} L${size - pad},${size - pad - 5} Q${size - pad - 5},${size - pad} ${size - pad - 10},${size - pad - 5} Q${size - pad - 15},${size - pad} ${size - pad - 20},${size - pad - 5} Q${size - pad - 25},${size - pad} ${pad},${size - pad - 5} Z`}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
        </svg>
      );
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <rect
            x={pad}
            y={pad}
            width={size - pad * 2}
            height={size - pad * 2}
            fill="none"
            stroke={stroke}
            strokeWidth="2"
            rx="2"
          />
        </svg>
      );
  }
}

export function StepBookOptions({
  pageCount,
  includePuzzles,
  includeTracing,
  includeCertificate,
  selectedAge,
  selectedBorder,
  bookTitle,
  childName,
  teacherName,
  dedication,
  specialInstructions,
  activityStepByStep,
  activityShading,
  activityCreativeChallenge,
  activityColorByNumber,
  onPageCountChange,
  onPuzzlesChange,
  onTracingChange,
  onCertificateChange,
  onBorderChange,
  onBookTitleChange,
  onChildNameChange,
  onTeacherNameChange,
  onDedicationChange,
  onSpecialInstructionsChange,
  onActivityStepByStepChange,
  onActivityShadingChange,
  onActivityCreativeChallengeChange,
  onActivityColorByNumberChange,
}: Props) {
  const age = ageNum(selectedAge);
  const showTeacher = selectedAge !== null && age >= 7;
  const [customPageCount, setCustomPageCount] = useState<string>("");

  const activities = [
    {
      key: "creative" as const,
      label: "Creative Challenges",
      emoji: "🎨",
      desc: "Open-ended drawing prompts",
      minAge: 0,
      checked: activityCreativeChallenge,
      onChange: onActivityCreativeChallengeChange,
      id: "activity-creative",
      ocid: "wizard.activity_creative.toggle",
    },
    {
      key: "colorByNumber" as const,
      label: "Color-by-Number",
      emoji: "🔢",
      desc: "Numbered zones to fill in",
      minAge: 4,
      checked: activityColorByNumber,
      onChange: onActivityColorByNumberChange,
      id: "activity-color-by-number",
      ocid: "wizard.activity_color_by_number.toggle",
    },
    {
      key: "stepByStep" as const,
      label: "Step-by-Step Drawing",
      emoji: "📐",
      desc: "Guided drawing lessons",
      minAge: 5,
      checked: activityStepByStep,
      onChange: onActivityStepByStepChange,
      id: "activity-step-by-step",
      ocid: "wizard.activity_step_by_step.toggle",
    },
    {
      key: "shading" as const,
      label: "Shading Exercises",
      emoji: "✏️",
      desc: "Light/shadow shading practice",
      minAge: 9,
      checked: activityShading,
      onChange: onActivityShadingChange,
      id: "activity-shading",
      ocid: "wizard.activity_shading.toggle",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          Customize your book
        </h2>
        <p className="text-muted-foreground text-lg">
          Choose length, borders, features, and personal touches
        </p>
      </div>

      {/* Page count selector */}
      <div className="bg-white/80 rounded-2xl border border-border p-6 shadow-card space-y-4">
        <h3 className="font-display font-semibold text-lg text-foreground pt-2">
          Number of pages
        </h3>
        <div data-ocid="wizard.page_count.select" className="flex gap-3">
          {PAGE_COUNT_OPTIONS.map((count) => {
            const isSelected = pageCount === count && customPageCount === "";
            return (
              <button
                type="button"
                key={count}
                onClick={() => {
                  setCustomPageCount("");
                  onPageCountChange(count);
                }}
                className={[
                  "flex-1 py-3 rounded-xl border-2 font-display font-bold text-lg transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  isSelected
                    ? "border-coral bg-coral text-white shadow-md scale-[1.04]"
                    : "border-border bg-white text-muted-foreground hover:border-coral/40 hover:text-coral",
                ].join(" ")}
              >
                {count}
                <span className="block text-xs font-body font-normal opacity-75">
                  pages
                </span>
              </button>
            );
          })}
        </div>
        {/* Custom page count */}
        <div className="flex items-center gap-3 pt-1">
          <Label
            htmlFor="customPageCount"
            className="text-sm font-body text-muted-foreground whitespace-nowrap"
          >
            Or enter custom:
          </Label>
          <Input
            id="customPageCount"
            data-ocid="wizard.custom_page_count.input"
            type="number"
            min={10}
            max={200}
            value={customPageCount}
            placeholder="e.g. 75"
            onChange={(e) => {
              const val = e.target.value;
              setCustomPageCount(val);
              const num = Number.parseInt(val, 10);
              if (!Number.isNaN(num) && num >= 10 && num <= 200) {
                onPageCountChange(num);
              }
            }}
            className="w-24 rounded-xl border-border/70 text-sm focus:border-coral focus-visible:ring-coral/30"
          />
          {customPageCount && (
            <span className="text-xs text-muted-foreground font-body">
              pages
            </span>
          )}
        </div>
      </div>

      {/* Border Style selector */}
      <div className="bg-white/80 rounded-2xl border border-border p-6 shadow-card space-y-4">
        <div className="pt-2">
          <h3 className="font-display font-semibold text-lg text-foreground">
            🖼️ Page Border Style
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Choose a decorative border for your coloring pages
          </p>
        </div>
        <div
          data-ocid="wizard.border_style.select"
          className="grid grid-cols-4 sm:grid-cols-6 gap-2"
        >
          {BORDER_STYLES.map((border) => {
            const isSelected = selectedBorder === border.id;
            return (
              <button
                key={border.id}
                type="button"
                onClick={() => onBorderChange(border.id)}
                className={[
                  "flex flex-col items-center gap-1.5 p-2 rounded-xl border-2 transition-all duration-200 cursor-pointer",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                  isSelected
                    ? "border-teal-500 bg-teal-50 shadow-md scale-[1.06]"
                    : "border-border/60 bg-white hover:border-teal-300 hover:bg-teal-50/40",
                ].join(" ")}
                title={border.label}
              >
                <BorderPreview borderStyle={border.id} />
                <span
                  className={[
                    "text-[9px] text-center leading-tight font-semibold",
                    isSelected ? "text-teal-700" : "text-muted-foreground",
                  ].join(" ")}
                >
                  {border.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Toggle options */}
      <div className="bg-white/80 rounded-2xl border border-border p-6 shadow-card space-y-5">
        <h3 className="font-display font-semibold text-lg text-foreground pt-2">
          Include sections
        </h3>

        <div className="flex items-center justify-between py-3 border-b border-border/60">
          <div className="space-y-0.5">
            <Label
              htmlFor="puzzles"
              className="font-display font-semibold text-base cursor-pointer"
            >
              🧩 Puzzle Pages
            </Label>
            <p className="text-sm text-muted-foreground">
              Word searches, mazes & brain games
            </p>
          </div>
          <Switch
            id="puzzles"
            data-ocid="wizard.puzzles.toggle"
            checked={includePuzzles}
            onCheckedChange={onPuzzlesChange}
          />
        </div>

        <div className="flex items-center justify-between py-3 border-b border-border/60">
          <div className="space-y-0.5">
            <Label
              htmlFor="tracing"
              className="font-display font-semibold text-base cursor-pointer"
            >
              ✏️ Tracing Pages
            </Label>
            <p className="text-sm text-muted-foreground">
              Dotted lines to trace and practice
            </p>
          </div>
          <Switch
            id="tracing"
            data-ocid="wizard.tracing.toggle"
            checked={includeTracing}
            onCheckedChange={onTracingChange}
          />
        </div>

        <div className="flex items-center justify-between py-3">
          <div className="space-y-0.5">
            <Label
              htmlFor="certificate"
              className="font-display font-semibold text-base cursor-pointer"
            >
              🏆 Certificate Page
            </Label>
            <p className="text-sm text-muted-foreground">
              Completion certificate to print & frame
            </p>
          </div>
          <Switch
            id="certificate"
            data-ocid="wizard.certificate.toggle"
            checked={includeCertificate}
            onCheckedChange={onCertificateChange}
          />
        </div>
      </div>

      {/* Personalization */}
      <div className="bg-white/80 rounded-2xl border border-border p-6 shadow-card space-y-5">
        <div className="pt-2">
          <h3 className="font-display font-semibold text-lg text-foreground">
            🌟 Personalization
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Make this book uniquely theirs
          </p>
        </div>

        {/* Book Title */}
        <div className="space-y-2">
          <Label
            htmlFor="bookTitle"
            className="font-display font-semibold text-sm text-foreground"
          >
            Book Title
          </Label>
          <Input
            id="bookTitle"
            data-ocid="wizard.book_title.input"
            value={bookTitle}
            onChange={(e) => onBookTitleChange(e.target.value)}
            placeholder="e.g. Mia's Animal Adventure Book"
            className="rounded-xl border-border/70 focus:border-coral focus-visible:ring-coral/30"
          />
        </div>

        {/* Child's Name */}
        <div className="space-y-2">
          <Label
            htmlFor="childName"
            className="font-display font-semibold text-sm text-foreground"
          >
            Child's Name
          </Label>
          <Input
            id="childName"
            data-ocid="wizard.child_name.input"
            value={childName}
            onChange={(e) => onChildNameChange(e.target.value)}
            placeholder="e.g. Mia"
            className="rounded-xl border-border/70 focus:border-coral focus-visible:ring-coral/30"
          />
        </div>

        {/* Teacher / Class Name — only for age 7+ */}
        {showTeacher && (
          <div className="space-y-2">
            <Label
              htmlFor="teacherName"
              className="font-display font-semibold text-sm text-foreground"
            >
              Teacher / Class Name
            </Label>
            <Input
              id="teacherName"
              data-ocid="wizard.teacher_name.input"
              value={teacherName}
              onChange={(e) => onTeacherNameChange(e.target.value)}
              placeholder="e.g. Mrs. Johnson — Grade 3"
              className="rounded-xl border-border/70 focus:border-coral focus-visible:ring-coral/30"
            />
          </div>
        )}

        {/* Dedication */}
        <div className="space-y-2">
          <Label
            htmlFor="dedication"
            className="font-display font-semibold text-sm text-foreground"
          >
            Dedication{" "}
            <span className="font-normal text-muted-foreground">
              (optional)
            </span>
          </Label>
          <Textarea
            id="dedication"
            data-ocid="wizard.dedication.textarea"
            value={dedication}
            onChange={(e) => onDedicationChange(e.target.value)}
            placeholder="e.g. For my little artist — keep coloring your world!"
            rows={3}
            className="rounded-xl border-border/70 focus:border-coral focus-visible:ring-coral/30 resize-none"
          />
        </div>

        {/* Special Instructions */}
        <div className="space-y-2">
          <Label
            htmlFor="specialInstructions"
            className="font-display font-semibold text-sm text-foreground"
          >
            Special Instructions{" "}
            <span className="font-normal text-muted-foreground">
              (optional)
            </span>
          </Label>
          <Textarea
            id="specialInstructions"
            data-ocid="wizard.special_instructions.textarea"
            value={specialInstructions}
            onChange={(e) => onSpecialInstructionsChange(e.target.value)}
            placeholder="e.g. Focus on ocean scenes and sea creatures"
            rows={2}
            className="rounded-xl border-border/70 focus:border-coral focus-visible:ring-coral/30 resize-none"
          />
        </div>
      </div>

      {/* Learning Activities */}
      <div className="bg-white/80 rounded-2xl border border-border p-6 shadow-card space-y-5">
        <div className="pt-2">
          <h3 className="font-display font-semibold text-lg text-foreground">
            📚 Learning Activities
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Age-appropriate activities to enrich the book
          </p>
        </div>

        {activities.map((activity, idx) => {
          const available = age === 0 || age >= activity.minAge;
          const isLast = idx === activities.length - 1;

          return (
            <div
              key={activity.key}
              className={[
                "flex items-center justify-between py-3",
                !isLast ? "border-b border-border/60" : "",
                !available ? "opacity-50" : "",
              ].join(" ")}
            >
              <div className="space-y-0.5 flex-1 mr-4">
                <Label
                  htmlFor={activity.id}
                  className={[
                    "font-display font-semibold text-base",
                    available ? "cursor-pointer" : "cursor-default",
                  ].join(" ")}
                >
                  {activity.emoji} {activity.label}
                  {!available && activity.minAge > 0 && (
                    <span className="ml-2 inline-flex items-center text-[10px] font-body font-semibold bg-muted text-muted-foreground rounded-full px-2 py-0.5">
                      Ages {activity.minAge}+
                    </span>
                  )}
                </Label>
                <p className="text-sm text-muted-foreground">{activity.desc}</p>
              </div>
              {available ? (
                <Switch
                  id={activity.id}
                  data-ocid={activity.ocid}
                  checked={activity.checked}
                  onCheckedChange={activity.onChange}
                />
              ) : (
                <div className="w-11 h-6 rounded-full bg-muted/60 flex items-center justify-start px-1">
                  <div className="w-4 h-4 rounded-full bg-muted" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
