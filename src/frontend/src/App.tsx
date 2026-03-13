import { Toaster } from "@/components/ui/sonner";
import { useEffect, useRef, useState } from "react";
import { LibraryScreen } from "./components/library/LibraryScreen";
import { WizardScreen } from "./components/wizard/WizardScreen";
import type { Screen } from "./types/wizard";

type FadeState = "visible" | "fading-out" | "fading-in";

export default function App() {
  const [displayScreen, setDisplayScreen] = useState<Screen>("wizard");
  const [fadeState, setFadeState] = useState<FadeState>("visible");
  const pendingScreenRef = useRef<Screen | null>(null);

  const transitionTo = (next: Screen) => {
    if (next === displayScreen) return;
    pendingScreenRef.current = next;
    setFadeState("fading-out");
  };

  useEffect(() => {
    if (fadeState === "fading-out") {
      const timer = setTimeout(() => {
        const next = pendingScreenRef.current;
        if (next) {
          setDisplayScreen(next);
        }
        setFadeState("fading-in");
      }, 250);
      return () => clearTimeout(timer);
    }
    if (fadeState === "fading-in") {
      // trigger re-render with visible class
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setFadeState("visible");
        });
      });
    }
  }, [fadeState]);

  const fadeClass = {
    visible: "screen-fade-visible screen-fade-active",
    "fading-out": "screen-fade-enter screen-fade-active",
    "fading-in": "screen-fade-enter screen-fade-active",
  }[fadeState];

  return (
    <>
      <div className={fadeClass}>
        {displayScreen === "wizard" ? (
          <WizardScreen onComplete={() => transitionTo("library")} />
        ) : (
          <LibraryScreen onNewBook={() => transitionTo("wizard")} />
        )}
      </div>
      <Toaster richColors position="top-center" />
    </>
  );
}
