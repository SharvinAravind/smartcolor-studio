import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileJson,
  FileText,
  Save,
  Sparkles,
  X,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import type { StoryFirstPageResult } from "../../lib/openrouterApi";
import { generateStoryFirstPages } from "../../lib/openrouterApi";
import type { BookPage, GeneratedBook } from "../../utils/bookGenerator";
import {
  downloadCSV,
  downloadJSON,
  printFullBook,
} from "../../utils/exportUtils";
import { BookPageRenderer } from "./BookPageRenderer";

interface Props {
  book: GeneratedBook;
  onClose: () => void;
  onSave: () => void;
  isSaving: boolean;
}

export function BookViewer({ book, onClose, onSave, isSaving }: Props) {
  const [currentPageIdx, setCurrentPageIdx] = useState(0);
  const [isPrinting, setIsPrinting] = useState(false);
  const [enrichedPages, setEnrichedPages] = useState<BookPage[]>(book.pages);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isEnhanced, setIsEnhanced] = useState(false);
  const [enhancingPhase, setEnhancingPhase] = useState<
    "idle" | "stories" | "illustrations"
  >("idle");

  const totalPages = enrichedPages.length;
  const currentPage = enrichedPages[currentPageIdx];

  // AI enhancement on mount
  useEffect(() => {
    let cancelled = false;

    async function enhance() {
      const coloringPages = book.pages
        .map((p, idx) => ({ page: p, idx }))
        .filter(({ page }) => page.type === "coloring");

      if (coloringPages.length === 0) return;

      setIsEnhancing(true);
      setEnhancingPhase("stories");

      try {
        const progressivePages = [...book.pages];

        // Story-first pipeline: stories are generated first then used as DALL-E prompts.
        // The UI updates progressively as each page completes.
        await generateStoryFirstPages(
          coloringPages,
          book.metadata.theme,
          book.metadata.ageLabel,
          (specIndex: number, result: StoryFirstPageResult) => {
            if (cancelled) return;
            const { idx } = coloringPages[specIndex];

            // Switch phase banner from stories → illustrations after first image lands
            if (specIndex === 0 && result.mainUrl) {
              setEnhancingPhase("illustrations");
            }

            progressivePages[idx] = {
              ...progressivePages[idx],
              title: result.title || progressivePages[idx].title,
              story: result.story || progressivePages[idx].story,
              instructions:
                result.instruction || progressivePages[idx].instructions,
              colors: result.colors?.length
                ? result.colors
                : progressivePages[idx].colors,
              referenceLabel: result.referenceLabel || result.sceneSpec.subject,
              imageUrl: result.mainUrl || progressivePages[idx].imageUrl,
              referenceImageUrl:
                result.referenceUrl || progressivePages[idx].referenceImageUrl,
            };
            setEnrichedPages([...progressivePages]);
          },
        );

        if (!cancelled) setIsEnhanced(true);
      } catch (err) {
        console.warn("AI enhancement failed:", err);
      } finally {
        if (!cancelled) {
          setIsEnhancing(false);
          setEnhancingPhase("idle");
        }
      }
    }

    enhance();
    return () => {
      cancelled = true;
    };
  }, [book]);

  const goNext = useCallback(() => {
    setCurrentPageIdx((prev) => Math.min(prev + 1, totalPages - 1));
  }, [totalPages]);

  const goPrev = useCallback(() => {
    setCurrentPageIdx((prev) => Math.max(prev - 1, 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        goPrev();
      } else if (e.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, onClose]);

  const handlePDF = () => {
    setIsPrinting(true);
    toast.success("Preparing full book PDF\u2026", {
      description: `Building all ${totalPages} pages for printing.`,
    });
    requestAnimationFrame(() => {
      try {
        // Pass enriched pages to print
        printFullBook({ ...book, pages: enrichedPages });
        setTimeout(() => setIsPrinting(false), 3000);
      } catch {
        setIsPrinting(false);
        toast.error("PDF generation failed", {
          description: "Please try again.",
        });
      }
    });
  };

  const handleJSON = () => {
    downloadJSON({ ...book, pages: enrichedPages });
    toast.success("JSON downloaded", {
      description: "Book data exported as JSON file.",
    });
  };

  const handleCSV = () => {
    downloadCSV({ ...book, pages: enrichedPages });
    toast.success("CSV downloaded", {
      description: "Book data exported as CSV file.",
    });
  };

  return (
    <div
      data-ocid="book.modal"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        backgroundColor: "oklch(0.97 0.01 85)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          flexShrink: 0,
          backgroundColor: "white",
          borderBottom: "1px solid #e5e7eb",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ flex: 1, minWidth: 0, paddingRight: "8px" }}>
          <h2
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "16px",
              fontWeight: 800,
              color: "#1a1a1a",
              margin: 0,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {book.metadata.themeEmoji} {book.metadata.title}
          </h2>
          {book.metadata.childName && (
            <p
              style={{
                fontFamily: "sans-serif",
                fontSize: "12px",
                color: "#6b7280",
                margin: "2px 0 0",
              }}
            >
              For {book.metadata.childName} \u00b7 {book.metadata.ageLabel}{" "}
              \u00b7 {book.metadata.theme}
            </p>
          )}
        </div>
        <button
          type="button"
          data-ocid="book.close_button"
          onClick={onClose}
          style={{
            flexShrink: 0,
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid #e5e7eb",
            backgroundColor: "white",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#6b7280",
            transition: "all 0.15s",
          }}
          aria-label="Close book viewer"
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#f3f4f6";
            e.currentTarget.style.color = "#1a1a1a";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "white";
            e.currentTarget.style.color = "#6b7280";
          }}
        >
          <X size={18} />
        </button>
      </div>

      {/* Page viewer area */}
      <div
        style={{
          flex: 1,
          overflow: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: "24px 16px 16px",
          gap: "16px",
        }}
      >
        {/* AI Enhancement banner */}
        {isEnhancing && (
          <div
            data-ocid="book.loading_state"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor:
                enhancingPhase === "stories" ? "#fefce8" : "#f0fdfa",
              border: `1px solid ${enhancingPhase === "stories" ? "#fde047" : "#5eead4"}`,
              borderRadius: "99px",
              padding: "6px 14px",
              fontSize: "12px",
              color: enhancingPhase === "stories" ? "#a16207" : "#0d9488",
              fontFamily: "sans-serif",
              fontWeight: 600,
              animation: "pulse 1.5s ease-in-out infinite",
            }}
          >
            <Sparkles size={14} />
            <span>
              {enhancingPhase === "stories"
                ? "\u270D\uFE0F Crafting your stories\u2026"
                : "\uD83C\uDFA8 Bringing stories to life\u2026 pages update as each completes"}
            </span>
          </div>
        )}
        {isEnhanced && !isEnhancing && (
          <div
            data-ocid="book.success_state"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              backgroundColor: "#f0fdfa",
              border: "1px solid #5eead4",
              borderRadius: "99px",
              padding: "4px 12px",
              fontSize: "11px",
              color: "#0d9488",
              fontFamily: "sans-serif",
              fontWeight: 700,
              letterSpacing: "0.3px",
            }}
          >
            <Sparkles size={12} />
            <span>AI Enhanced</span>
          </div>
        )}

        {/* Page navigator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            data-ocid="book.pagination_prev"
            onClick={goPrev}
            disabled={currentPageIdx === 0}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              border: "2px solid #e5e7eb",
              backgroundColor: "white",
              cursor: currentPageIdx === 0 ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: currentPageIdx === 0 ? "#d1d5db" : "#e07060",
              opacity: currentPageIdx === 0 ? 0.5 : 1,
              transition: "all 0.15s",
              flexShrink: 0,
            }}
            aria-label="Previous page"
          >
            <ChevronLeft size={20} />
          </button>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: "13px",
              color: "#6b7280",
              fontWeight: 600,
              minWidth: "90px",
              textAlign: "center",
            }}
          >
            Page {currentPageIdx + 1} of {totalPages}
          </span>
          <button
            type="button"
            data-ocid="book.pagination_next"
            onClick={goNext}
            disabled={currentPageIdx === totalPages - 1}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              border: "2px solid #e5e7eb",
              backgroundColor: "white",
              cursor:
                currentPageIdx === totalPages - 1 ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: currentPageIdx === totalPages - 1 ? "#d1d5db" : "#e07060",
              opacity: currentPageIdx === totalPages - 1 ? 0.5 : 1,
              transition: "all 0.15s",
              flexShrink: 0,
            }}
            aria-label="Next page"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Page type badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            backgroundColor: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "99px",
            padding: "4px 12px",
            fontSize: "12px",
            color: "#6b7280",
            fontFamily: "sans-serif",
          }}
        >
          <span>
            {currentPage.type === "cover" && "\uD83D\uDCD6 Cover"}
            {currentPage.type === "coloring" &&
              "\uD83D\uDD8D\uFE0F Coloring Page"}
            {currentPage.type === "tracing" && "\u270F\uFE0F Tracing Page"}
            {currentPage.type === "puzzle" && "\uD83E\uDDE9 Puzzle Page"}
            {currentPage.type === "certificate" && "\uD83C\uDFC6 Certificate"}
            {currentPage.type === "stepByStep" && "\uD83D\uDCC0 Step-by-Step"}
            {currentPage.type === "shading" && "\uD83C\uDFA8 Shading Exercise"}
          </span>
        </div>

        {/* The actual page */}
        <div
          className="print-book-container"
          style={{
            width: "100%",
            maxWidth: "500px",
            boxShadow:
              "0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          <BookPageRenderer
            page={currentPage}
            metadata={book.metadata}
            isForPrint={false}
          />
        </div>

        {/* Keyboard hint */}
        <p
          style={{
            fontFamily: "sans-serif",
            fontSize: "11px",
            color: "#9ca3af",
            textAlign: "center",
            margin: "4px 0 0",
          }}
        >
          \u2190 \u2192 arrow keys to navigate
        </p>
      </div>

      {/* Bottom action bar */}
      <div
        style={{
          flexShrink: 0,
          backgroundColor: "white",
          borderTop: "1px solid #e5e7eb",
          padding: "12px 16px",
          boxShadow: "0 -2px 8px rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "500px",
            margin: "0 auto",
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
          }}
        >
          <Button
            data-ocid="book.primary_button"
            onClick={handlePDF}
            disabled={isPrinting}
            size="sm"
            style={{
              flex: 1,
              minWidth: "120px",
              backgroundColor: isPrinting ? "#9ca3af" : "#e07060",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 700,
              fontSize: "13px",
            }}
            className="hover:opacity-90 transition-opacity"
          >
            <Download size={14} className="mr-1.5" />
            {isPrinting ? "Preparing\u2026" : `PDF (${totalPages}p)`}
          </Button>

          <Button
            data-ocid="book.secondary_button"
            onClick={handleJSON}
            size="sm"
            variant="outline"
            style={{
              flex: 1,
              minWidth: "100px",
              borderColor: "#5eead4",
              color: "#0d9488",
              borderRadius: "10px",
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 700,
              fontSize: "13px",
            }}
            className="hover:bg-teal-50 transition-colors"
          >
            <FileJson size={14} className="mr-1.5" />
            Export JSON
          </Button>

          <Button
            data-ocid="book.edit_button"
            onClick={handleCSV}
            size="sm"
            variant="outline"
            style={{
              flex: 1,
              minWidth: "100px",
              borderColor: "#fcd34d",
              color: "#d97706",
              borderRadius: "10px",
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 700,
              fontSize: "13px",
            }}
            className="hover:bg-amber-50 transition-colors"
          >
            <FileText size={14} className="mr-1.5" />
            Export CSV
          </Button>

          <Button
            data-ocid="book.save_button"
            onClick={onSave}
            disabled={isSaving}
            size="sm"
            style={{
              flex: 1,
              minWidth: "100px",
              backgroundColor: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 700,
              fontSize: "13px",
            }}
            className="hover:opacity-90 transition-opacity"
          >
            <Save size={14} className="mr-1.5" />
            {isSaving ? "Saving\u2026" : "Save to Library"}
          </Button>
        </div>
      </div>
    </div>
  );
}
