import { useEffect, useRef, useState } from "react";

interface Props {
  onComplete: () => void;
  bookTitle: string;
}

const STAGES = [
  { label: "Applying age rules…", emoji: "📏" },
  { label: "Generating coloring pages…", emoji: "🖍️" },
  { label: "Adding activities…", emoji: "🎯" },
  { label: "Compiling book…", emoji: "📚" },
  { label: "Ready!", emoji: "✨" },
];

const STAGE_DURATION = 380; // ms per stage
const TOTAL_DURATION = STAGES.length * STAGE_DURATION; // ~1.9s

export function GenerationProgress({ onComplete, bookTitle }: Props) {
  const [progress, setProgress] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const completedRef = useRef(false);
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    const start = Date.now();
    startTimeRef.current = start;

    let animFrame: number;
    let stageTimer: ReturnType<typeof setTimeout>;

    function tick() {
      const elapsed = Date.now() - start;
      const rawProgress = Math.min(100, (elapsed / TOTAL_DURATION) * 100);
      setProgress(rawProgress);

      const newStageIdx = Math.min(
        STAGES.length - 1,
        Math.floor(elapsed / STAGE_DURATION),
      );
      setStageIdx(newStageIdx);

      if (rawProgress < 100) {
        animFrame = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setStageIdx(STAGES.length - 1);
        // Brief delay after reaching 100%
        stageTimer = setTimeout(() => {
          if (!completedRef.current) {
            completedRef.current = true;
            onComplete();
          }
        }, 300);
      }
    }

    animFrame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animFrame);
      clearTimeout(stageTimer);
    };
  }, [onComplete]);

  const currentStage = STAGES[stageIdx];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        backgroundColor: "rgba(255, 250, 245, 0.97)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "24px",
          padding: "40px 32px",
          maxWidth: "400px",
          width: "100%",
          boxShadow:
            "0 20px 60px rgba(0,0,0,0.12), 0 4px 20px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
          border: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        {/* Animated emoji */}
        <div
          style={{
            fontSize: "52px",
            lineHeight: 1,
            animation: "gen-bounce 1.2s ease-in-out infinite",
          }}
        >
          {currentStage.emoji}
        </div>

        {/* Title */}
        <div
          style={{
            textAlign: "center",
            gap: "8px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h2
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "20px",
              fontWeight: 800,
              color: "#1a1a1a",
              margin: 0,
            }}
          >
            Generating your book…
          </h2>
          <p
            style={{
              fontFamily: "sans-serif",
              fontSize: "14px",
              color: "#6b7280",
              margin: 0,
              maxWidth: "280px",
            }}
          >
            {bookTitle && (
              <>
                <em
                  style={{
                    color: "#e07060",
                    fontStyle: "normal",
                    fontWeight: 600,
                  }}
                >
                  {bookTitle}
                </em>{" "}
                is being crafted
              </>
            )}
          </p>
        </div>

        {/* Progress bar */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <div
            style={{
              height: "10px",
              backgroundColor: "#f3f4f6",
              borderRadius: "99px",
              overflow: "hidden",
              width: "100%",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: "linear-gradient(90deg, #e07060, #f59e0b)",
                borderRadius: "99px",
                transition: "width 0.1s linear",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "13px",
                color: "#6b7280",
                fontWeight: 500,
              }}
            >
              {currentStage.label}
            </span>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: "13px",
                color: "#e07060",
                fontWeight: 700,
              }}
            >
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        {/* Stage dots */}
        <div style={{ display: "flex", gap: "8px" }}>
          {STAGES.map((stage, i) => (
            <div
              key={stage.label}
              style={{
                width: i <= stageIdx ? "24px" : "8px",
                height: "8px",
                borderRadius: "99px",
                backgroundColor:
                  i === stageIdx
                    ? "#e07060"
                    : i < stageIdx
                      ? "#fcd34d"
                      : "#e5e7eb",
                transition: "all 0.3s ease",
              }}
              title={stage.label}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes gen-bounce {
          0%, 100% { transform: translateY(0) scale(1); }
          40% { transform: translateY(-10px) scale(1.08); }
          60% { transform: translateY(-5px) scale(1.04); }
        }
      `}</style>
    </div>
  );
}
