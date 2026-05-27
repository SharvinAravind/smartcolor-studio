import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Download, Eye, FileJson, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AGE_TIERS, THEME_OPTIONS } from "../../data/wizardData";
import { useGetAllConfigs } from "../../hooks/useQueries";
import { type BookConfig, PrintFormat } from "../../types/book";
import {
  type GeneratedBook,
  generateBook,
  getDefaultAgeRules,
} from "../../utils/bookGenerator";
import { downloadJSON, printFullBook } from "../../utils/exportUtils";
import { BookViewer } from "../book/BookViewer";

function getAgeTierLabel(age: bigint): string {
  const tier = AGE_TIERS.find((t) => t.age === age);
  if (tier) return tier.label;
  // Fallback: find closest
  const n = Number(age);
  if (n <= 2) return "Ages 1–2";
  if (n <= 4) return "Ages 3–4";
  if (n <= 6) return "Ages 5–6";
  if (n <= 9) return "Ages 7–9";
  if (n <= 12) return "Ages 10–12";
  return "Ages 13–15";
}

function getThemeInfo(theme: string): { label: string; emoji: string } {
  const t = THEME_OPTIONS.find((o) => o.id === theme);
  return { label: t?.label ?? theme, emoji: t?.emoji ?? "📚" };
}

function getFormatLabel(fmt: PrintFormat): string {
  return fmt === PrintFormat.a4 ? "A4" : "US Letter";
}

interface BookCardProps {
  config: BookConfig;
  index: number;
  onView: () => void;
  onDownloadPDF: () => void;
  onExportJSON: () => void;
}

function BookCard({
  config,
  index,
  onView,
  onDownloadPDF,
  onExportJSON,
}: BookCardProps) {
  const { label: themeLabel, emoji } = getThemeInfo(config.theme);
  const ageLabel = getAgeTierLabel(config.age);
  const formatLabel = getFormatLabel(config.printFormat);

  const cardColors = [
    "from-coral/5 to-orange-50 border-coral/20",
    "from-teal/5 to-cyan-50 border-teal/20",
    "from-violet/5 to-purple-50 border-violet/20",
    "from-mint/5 to-green-50 border-mint/20",
  ];
  const colorClass = cardColors[index % cardColors.length];

  return (
    <div
      data-ocid={`library.books.item.${index + 1}`}
      className={[
        "card-animate",
        `card-animate-${Math.min(index + 1, 6)}`,
        `bg-gradient-to-br ${colorClass} border rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-200 hover:scale-[1.01]`,
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-4">
          <span className="text-3xl">{emoji}</span>
          <div>
            <h3 className="font-display font-bold text-base text-foreground leading-tight">
              {themeLabel} Book
            </h3>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              Coloring Book
            </p>
            <p className="text-sm text-muted-foreground mt-0.5">{ageLabel}</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs shrink-0">
          {formatLabel}
        </Badge>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="flex-1 h-1.5 rounded-full bg-background overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-coral to-amber"
            style={{
              width: `${Math.min(100, (Number(config.pageCount) / 100) * 100)}%`,
            }}
          />
        </div>
        <span className="text-xs font-mono font-semibold text-muted-foreground">
          {String(config.pageCount)}p
        </span>
      </div>

      <div className="h-px bg-border/40 mb-4" />

      <div className="flex flex-wrap gap-1.5 mb-4">
        {config.includePuzzles && (
          <span className="inline-flex items-center gap-1 text-xs bg-background/80 border border-border/60 rounded-full px-2.5 py-1 font-body">
            🧩 Puzzles
          </span>
        )}
        {config.includeTracing && (
          <span className="inline-flex items-center gap-1 text-xs bg-background/80 border border-border/60 rounded-full px-2.5 py-1 font-body">
            ✏️ Tracing
          </span>
        )}
        {config.includeCertificate && (
          <span className="inline-flex items-center gap-1 text-xs bg-background/80 border border-border/60 rounded-full px-2.5 py-1 font-body">
            🏆 Certificate
          </span>
        )}
        {!config.includePuzzles &&
          !config.includeTracing &&
          !config.includeCertificate && (
            <span className="text-xs text-muted-foreground">Coloring only</span>
          )}
      </div>

      {/* Action buttons */}
      <div className="h-px bg-border/40 mb-3" />
      <div className="flex gap-2 flex-wrap">
        <Button
          data-ocid={`library.books.item.${index + 1}.button`}
          onClick={onView}
          size="sm"
          variant="default"
          className="flex-1 min-w-0 bg-coral hover:bg-coral/90 text-white rounded-xl text-xs font-display font-semibold"
        >
          <Eye size={13} className="mr-1" />
          View Book
        </Button>
        <Button
          data-ocid={`library.books.item.${index + 1}.secondary_button`}
          onClick={onDownloadPDF}
          size="sm"
          variant="outline"
          className="flex-1 min-w-0 rounded-xl text-xs font-display font-semibold border-border hover:border-coral/40 hover:text-coral"
        >
          <Download size={13} className="mr-1" />
          PDF
        </Button>
        <Button
          data-ocid={`library.books.item.${index + 1}.edit_button`}
          onClick={onExportJSON}
          size="sm"
          variant="outline"
          className="flex-1 min-w-0 rounded-xl text-xs font-display font-semibold border-border hover:border-teal/60 hover:text-teal-700"
        >
          <FileJson size={13} className="mr-1" />
          JSON
        </Button>
      </div>
    </div>
  );
}

function LoadingGrid() {
  return (
    <div
      data-ocid="library.loading_state"
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="bg-white rounded-2xl border border-border p-5 shadow-card space-y-3"
        >
          <div className="flex items-center gap-3">
            <Skeleton className="w-10 h-10 rounded-xl" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-4 w-32 rounded" />
              <Skeleton className="h-3 w-20 rounded" />
            </div>
          </div>
          <Skeleton className="h-2 w-full rounded-full" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-14 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState({ onNew }: { onNew: () => void }) {
  return (
    <div
      data-ocid="library.empty_state"
      className="flex flex-col items-center justify-center py-20 text-center space-y-5"
    >
      <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-coral/20 to-amber/20 flex items-center justify-center float-anim">
        <BookOpen className="w-12 h-12 text-coral" />
      </div>
      <div className="space-y-2">
        <h3 className="font-display font-bold text-2xl text-foreground">
          No books yet
        </h3>
        <p className="text-muted-foreground max-w-xs">
          Create your first age-adaptive coloring book to get started
        </p>
      </div>
      <Button
        onClick={onNew}
        size="lg"
        className="bg-coral hover:bg-coral/90 text-white rounded-xl px-8 font-display font-semibold shadow-lg"
        data-ocid="library.new_book.button"
      >
        <Plus className="mr-2 w-5 h-5" />
        Create First Book
      </Button>
    </div>
  );
}

interface Props {
  onNewBook: () => void;
}

function buildBookFromConfig(config: BookConfig): GeneratedBook {
  const rules = getDefaultAgeRules(config.age);
  const themeOption = THEME_OPTIONS.find((t) => t.id === config.theme);
  const themeLabel = themeOption?.label ?? String(config.theme);
  const ageTier = AGE_TIERS.find((t) => t.age === config.age);

  return generateBook(
    {
      selectedAge: config.age,
      selectedAgeTier: ageTier ?? null,
      selectedTheme: String(config.theme),
      pageCount: Number(config.pageCount),
      includePuzzles: config.includePuzzles,
      includeTracing: config.includeTracing,
      includeCertificate: config.includeCertificate,
      printFormat: config.printFormat,
      ageRules: rules,
      selectedBorder: "plain_thick",
      bookTitle: `${themeLabel} Coloring Book`,
      childName: "",
      teacherName: "",
      dedication: "",
      specialInstructions: "",
      activityStepByStep: false,
      activityShading: false,
      activityCreativeChallenge: false,
      activityColorByNumber: false,
    },
    rules,
    "plain_thick",
  );
}

export function LibraryScreen({ onNewBook }: Props) {
  const { data: configs, isLoading, isError } = useGetAllConfigs();
  const [viewingBook, setViewingBook] = useState<GeneratedBook | null>(null);

  const handleView = (config: BookConfig) => {
    const book = buildBookFromConfig(config);
    setViewingBook(book);
  };

  const handleDownloadPDF = (config: BookConfig) => {
    const book = buildBookFromConfig(config);
    toast.success("Preparing full book PDF…", {
      description: `Building all ${book.pages.length} pages for printing.`,
    });
    requestAnimationFrame(() => {
      printFullBook(book);
    });
  };

  const handleExportJSON = (config: BookConfig) => {
    const book = buildBookFromConfig(config);
    downloadJSON(book);
    toast.success("JSON exported", {
      description: "Book data downloaded as JSON file.",
    });
  };

  return (
    <>
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border/60 px-4 py-4">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-coral flex items-center justify-center">
                <span className="text-white text-lg">🎨</span>
              </div>
              <h1 className="font-display font-bold text-xl text-foreground">
                SmartColor Studio
              </h1>
            </div>
            <Button
              data-ocid="library.new_book.button"
              onClick={onNewBook}
              size="sm"
              className="bg-coral hover:bg-coral/90 text-white rounded-xl font-display font-semibold shadow-md"
            >
              <Plus className="mr-1.5 w-4 h-4" />
              New Book
            </Button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 px-4 py-8">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="space-y-1">
              <h2 className="font-display font-bold text-3xl text-foreground">
                My Books
              </h2>
              {configs && configs.length > 0 && (
                <p className="text-muted-foreground">
                  {configs.length} book{configs.length !== 1 ? "s" : ""} created
                </p>
              )}
            </div>

            {isLoading ? (
              <LoadingGrid />
            ) : isError ? (
              <div
                data-ocid="library.error_state"
                className="text-center py-12 text-destructive font-body"
              >
                Failed to load your books. Please refresh.
              </div>
            ) : !configs || configs.length === 0 ? (
              <EmptyState onNew={onNewBook} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {configs.map((config, i) => (
                  <BookCard
                    key={String(config.id)}
                    config={config}
                    index={i}
                    onView={() => handleView(config)}
                    onDownloadPDF={() => handleDownloadPDF(config)}
                    onExportJSON={() => handleExportJSON(config)}
                  />
                ))}
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="py-6 px-4 border-t border-border/40 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              className="hover:text-coral transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Built with ❤️ using caffeine.ai
            </a>
          </p>
        </footer>
      </div>

      {/* Book viewer overlay */}
      {viewingBook && (
        <BookViewer
          book={viewingBook}
          onClose={() => setViewingBook(null)}
          onSave={() => {
            toast.success("Book saved to library!");
            setViewingBook(null);
          }}
          isSaving={false}
        />
      )}
    </>
  );
}
