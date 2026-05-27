import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  useComputeAgeRules,
  useCreateBookConfig,
} from "../../hooks/useQueries";
import { PrintFormat } from "../../types/book";
import type { AgeTier, WizardState } from "../../types/wizard";
import { type GeneratedBook, generateBook } from "../../utils/bookGenerator";
import { BookViewer } from "../book/BookViewer";
import { GenerationProgress } from "../book/GenerationProgress";
import { StepAgeSelection } from "./StepAgeSelection";
import { StepBookOptions } from "./StepBookOptions";
import { StepPreview } from "./StepPreview";
import { StepPrintFormat } from "./StepPrintFormat";
import { StepThemeSelection } from "./StepThemeSelection";
import { WizardProgress } from "./WizardProgress";

const TOTAL_STEPS = 5;

interface Props {
  onComplete: () => void;
}

type AnimState =
  | "visible"
  | "exit-left"
  | "exit-right"
  | "enter-right"
  | "enter-left";

type WizardPhase = "steps" | "generating" | "viewer";

export function WizardScreen({ onComplete }: Props) {
  const [step, setStep] = useState(1);
  const [animState, setAnimState] = useState<AnimState>("visible");
  const [displayStep, setDisplayStep] = useState(1);
  const directionRef = useRef<"forward" | "backward">("forward");
  const [wizardPhase, setWizardPhase] = useState<WizardPhase>("steps");
  const [generatedBook, setGeneratedBook] = useState<GeneratedBook | null>(
    null,
  );

  const [wizardState, setWizardState] = useState<WizardState>({
    selectedAge: null,
    selectedAgeTier: null,
    selectedTheme: null,
    pageCount: 40,
    includePuzzles: false,
    includeTracing: false,
    includeCertificate: false,
    printFormat: PrintFormat.usLetter,
    ageRules: null,
    selectedBorder: "plain_thick",
    bookTitle: "",
    childName: "",
    teacherName: "",
    dedication: "",
    specialInstructions: "",
    activityStepByStep: false,
    activityShading: false,
    activityCreativeChallenge: false,
    activityColorByNumber: false,
  });

  const { data: fetchedRules, isLoading: isLoadingRules } = useComputeAgeRules(
    wizardState.selectedAge,
  );
  const createMutation = useCreateBookConfig();

  // Sync fetched rules into wizard state
  useEffect(() => {
    if (fetchedRules) {
      setWizardState((prev) => ({ ...prev, ageRules: fetchedRules }));
    }
  }, [fetchedRules]);

  const canAdvance = useCallback((): boolean => {
    switch (displayStep) {
      case 1:
        return wizardState.selectedAge !== null;
      case 2:
        return wizardState.selectedTheme !== null;
      case 3:
        return true;
      case 4:
        return true;
      case 5:
        return true;
      default:
        return false;
    }
  }, [displayStep, wizardState.selectedAge, wizardState.selectedTheme]);

  const transitionTo = useCallback(
    (nextStep: number, dir: "forward" | "backward") => {
      directionRef.current = dir;
      const exitClass = dir === "forward" ? "exit-left" : "exit-right";
      setAnimState(exitClass);
      setTimeout(() => {
        setDisplayStep(nextStep);
        setStep(nextStep);
        setAnimState(dir === "forward" ? "enter-right" : "enter-left");
        // Tiny delay for DOM to repaint before animating in
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setAnimState("visible");
          });
        });
      }, 280);
    },
    [],
  );

  const handleNext = useCallback(() => {
    if (!canAdvance() || displayStep >= TOTAL_STEPS) return;
    transitionTo(displayStep + 1, "forward");
  }, [canAdvance, displayStep, transitionTo]);

  const handleBack = useCallback(() => {
    if (displayStep <= 1) return;
    transitionTo(displayStep - 1, "backward");
  }, [displayStep, transitionTo]);

  const handleConfirm = useCallback(async () => {
    if (!wizardState.selectedAge || !wizardState.selectedTheme) return;
    // Always proceed to generation — backend save is best-effort
    try {
      // Only pass backend-compatible themes; use "animals" as fallback for custom theme IDs
      const backendThemes = ["animals", "vehicles", "seasons", "fairyTales"];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const backendTheme = backendThemes.includes(
        wizardState.selectedTheme as string,
      )
        ? (wizardState.selectedTheme as any)
        : ("animals" as any);
      await createMutation.mutateAsync({
        age: wizardState.selectedAge,
        theme: backendTheme,
        pageCount: BigInt(wizardState.pageCount),
        includePuzzles: wizardState.includePuzzles,
        includeTracing: wizardState.includeTracing,
        includeCertificate: wizardState.includeCertificate,
        printFormat: wizardState.printFormat,
      });
    } catch {
      // Backend save failed — silently continue
    }
    setWizardPhase("generating");
  }, [wizardState, createMutation]);

  const handleGenerationComplete = useCallback(() => {
    const book = generateBook(
      wizardState,
      wizardState.ageRules,
      wizardState.selectedBorder,
    );
    setGeneratedBook(book);
    setWizardPhase("viewer");
  }, [wizardState]);

  const handleViewerClose = useCallback(() => {
    onComplete();
  }, [onComplete]);

  const handleViewerSave = useCallback(() => {
    toast.success("Book saved to library!", {
      description: "You can find your book in My Books.",
    });
    onComplete();
  }, [onComplete]);

  // Map animation state to CSS class
  const animClass = {
    visible: "step-visible step-enter-active",
    "exit-left": "step-exit-to-left",
    "exit-right": "step-exit-to-right",
    "enter-right": "step-enter-from-right step-enter-active",
    "enter-left": "step-enter-from-left step-enter-active",
  }[animState];

  return (
    <>
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border/60 px-4 py-3">
          <div className="max-w-2xl mx-auto">
            <WizardProgress
              currentStep={step}
              totalSteps={TOTAL_STEPS}
              onBack={handleBack}
            />
          </div>
        </header>

        {/* Step content */}
        <main className="flex-1 px-4 py-8 overflow-hidden">
          <div className="max-w-2xl mx-auto">
            <div className={animClass} style={{ minHeight: "400px" }}>
              {displayStep === 1 && (
                <StepAgeSelection
                  selected={wizardState.selectedAge}
                  onSelect={(tier: AgeTier) =>
                    setWizardState((prev) => ({
                      ...prev,
                      selectedAge: tier.age,
                      selectedAgeTier: tier,
                    }))
                  }
                />
              )}
              {displayStep === 2 && (
                <StepThemeSelection
                  selected={wizardState.selectedTheme}
                  onSelect={(theme: string) =>
                    setWizardState((prev) => ({
                      ...prev,
                      selectedTheme: theme,
                    }))
                  }
                />
              )}
              {displayStep === 3 && (
                <StepBookOptions
                  pageCount={wizardState.pageCount}
                  includePuzzles={wizardState.includePuzzles}
                  includeTracing={wizardState.includeTracing}
                  includeCertificate={wizardState.includeCertificate}
                  selectedAge={wizardState.selectedAge}
                  selectedBorder={wizardState.selectedBorder}
                  bookTitle={wizardState.bookTitle}
                  childName={wizardState.childName}
                  teacherName={wizardState.teacherName}
                  dedication={wizardState.dedication}
                  specialInstructions={wizardState.specialInstructions}
                  activityStepByStep={wizardState.activityStepByStep}
                  activityShading={wizardState.activityShading}
                  activityCreativeChallenge={
                    wizardState.activityCreativeChallenge
                  }
                  activityColorByNumber={wizardState.activityColorByNumber}
                  onPageCountChange={(count) =>
                    setWizardState((prev) => ({ ...prev, pageCount: count }))
                  }
                  onPuzzlesChange={(val) =>
                    setWizardState((prev) => ({ ...prev, includePuzzles: val }))
                  }
                  onTracingChange={(val) =>
                    setWizardState((prev) => ({ ...prev, includeTracing: val }))
                  }
                  onCertificateChange={(val) =>
                    setWizardState((prev) => ({
                      ...prev,
                      includeCertificate: val,
                    }))
                  }
                  onBorderChange={(val) =>
                    setWizardState((prev) => ({ ...prev, selectedBorder: val }))
                  }
                  onBookTitleChange={(val) =>
                    setWizardState((prev) => ({ ...prev, bookTitle: val }))
                  }
                  onChildNameChange={(val) =>
                    setWizardState((prev) => ({ ...prev, childName: val }))
                  }
                  onTeacherNameChange={(val) =>
                    setWizardState((prev) => ({ ...prev, teacherName: val }))
                  }
                  onDedicationChange={(val) =>
                    setWizardState((prev) => ({ ...prev, dedication: val }))
                  }
                  onSpecialInstructionsChange={(val) =>
                    setWizardState((prev) => ({
                      ...prev,
                      specialInstructions: val,
                    }))
                  }
                  onActivityStepByStepChange={(val) =>
                    setWizardState((prev) => ({
                      ...prev,
                      activityStepByStep: val,
                    }))
                  }
                  onActivityShadingChange={(val) =>
                    setWizardState((prev) => ({
                      ...prev,
                      activityShading: val,
                    }))
                  }
                  onActivityCreativeChallengeChange={(val) =>
                    setWizardState((prev) => ({
                      ...prev,
                      activityCreativeChallenge: val,
                    }))
                  }
                  onActivityColorByNumberChange={(val) =>
                    setWizardState((prev) => ({
                      ...prev,
                      activityColorByNumber: val,
                    }))
                  }
                />
              )}
              {displayStep === 4 && (
                <StepPrintFormat
                  selected={wizardState.printFormat}
                  onSelect={(fmt: PrintFormat) =>
                    setWizardState((prev) => ({ ...prev, printFormat: fmt }))
                  }
                />
              )}
              {displayStep === 5 && (
                <StepPreview
                  state={wizardState}
                  isCreating={createMutation.isPending}
                  isLoadingRules={isLoadingRules}
                  onConfirm={handleConfirm}
                />
              )}
            </div>
          </div>
        </main>

        {/* Bottom nav (steps 1–4) */}
        {displayStep < TOTAL_STEPS && (
          <div className="sticky bottom-0 bg-background/90 backdrop-blur-md border-t border-border/60 px-4 py-4">
            <div className="max-w-2xl mx-auto">
              <Button
                data-ocid="wizard.next.button"
                onClick={handleNext}
                disabled={!canAdvance()}
                size="lg"
                className={[
                  "w-full rounded-xl py-6 font-display font-bold text-lg transition-all duration-200",
                  canAdvance()
                    ? "bg-coral hover:bg-coral/90 text-white shadow-lg hover:shadow-xl hover:scale-[1.01]"
                    : "bg-muted text-muted-foreground cursor-not-allowed",
                ].join(" ")}
              >
                {displayStep === 4 ? "Preview Book" : "Continue"}
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        )}

        {createMutation.isError && (
          <div
            data-ocid="wizard.error_state"
            className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-destructive text-destructive-foreground px-4 py-2 rounded-full text-sm shadow-lg"
          >
            Something went wrong. Please try again.
          </div>
        )}
      </div>

      {/* Generation progress overlay */}
      {wizardPhase === "generating" && (
        <GenerationProgress
          bookTitle={
            wizardState.bookTitle ||
            `${wizardState.selectedAgeTier?.label ?? ""} Book`
          }
          onComplete={handleGenerationComplete}
        />
      )}

      {/* Book viewer overlay */}
      {wizardPhase === "viewer" && generatedBook && (
        <BookViewer
          book={generatedBook}
          onClose={handleViewerClose}
          onSave={handleViewerSave}
          isSaving={false}
        />
      )}
    </>
  );
}
