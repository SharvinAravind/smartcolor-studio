import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

const STEP_LABELS = ["Age", "Theme", "Options", "Format", "Preview"];

interface Props {
  currentStep: number; // 1-based
  totalSteps: number;
  onBack: () => void;
}

export function WizardProgress({ currentStep, onBack }: Props) {
  return (
    <div className="w-full flex items-center gap-3">
      {/* Back button */}
      <Button
        variant="ghost"
        size="icon"
        data-ocid="wizard.back.button"
        onClick={onBack}
        className={[
          "rounded-full w-9 h-9 shrink-0 transition-all duration-200",
          currentStep > 1
            ? "opacity-100 pointer-events-auto hover:bg-coral/10 hover:text-coral"
            : "opacity-0 pointer-events-none",
        ].join(" ")}
        aria-hidden={currentStep === 1}
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>

      {/* Step track */}
      <div className="flex-1 flex items-center justify-center gap-0">
        {STEP_LABELS.map((label, i) => {
          const stepNum = i + 1;
          const isActive = stepNum === currentStep;
          const isDone = stepNum < currentStep;
          const isLast = i === STEP_LABELS.length - 1;

          return (
            <div key={label} className="flex items-center">
              {/* Step node */}
              <div className="flex flex-col items-center gap-1">
                <div
                  className={[
                    "flex items-center justify-center text-xs font-display font-bold transition-all duration-300",
                    isActive
                      ? "w-8 h-8 rounded-full bg-coral text-white scale-110 shadow-md shadow-coral/30"
                      : isDone
                        ? "w-7 h-7 rounded-full bg-coral/15 text-coral"
                        : "w-7 h-7 rounded-full bg-muted text-muted-foreground",
                  ].join(" ")}
                >
                  {isDone ? (
                    <svg
                      width="12"
                      height="10"
                      viewBox="0 0 12 10"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 5L4.5 8.5L11 1.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    stepNum
                  )}
                </div>
                <span
                  className={[
                    "text-[9px] font-body font-medium leading-none whitespace-nowrap",
                    isActive
                      ? "text-coral font-semibold"
                      : isDone
                        ? "text-coral/50"
                        : "text-muted-foreground",
                  ].join(" ")}
                >
                  {label}
                </span>
              </div>

              {/* Connector */}
              {!isLast && (
                <div className="w-8 h-0.5 mx-0.5 mb-3.5 rounded-full overflow-hidden bg-muted">
                  <div
                    className="h-full rounded-full bg-coral/50 transition-all duration-500 ease-out"
                    style={{ width: isDone ? "100%" : "0%" }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Spacer to balance back button */}
      <div className="w-9 shrink-0" />
    </div>
  );
}
