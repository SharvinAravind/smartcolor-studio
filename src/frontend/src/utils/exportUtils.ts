import type { BookPage, GeneratedBook } from "./bookGenerator";

export function downloadJSON(book: GeneratedBook): void {
  const json = JSON.stringify(book, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safeName = book.metadata.title
    .replace(/[^a-z0-9\s-]/gi, "")
    .replace(/\s+/g, "-")
    .toLowerCase();
  a.download = `${safeName}-book-data.json`;
  a.href = url;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadCSV(book: GeneratedBook): void {
  function escapeCSV(value: string): string {
    if (/[",\n\r]/.test(value)) {
      return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
  }

  const rows: string[] = [
    "SmartColor Studio — Book Export",
    `Title,${escapeCSV(book.metadata.title)}`,
    `Child Name,${escapeCSV(book.metadata.childName)}`,
    `Theme,${escapeCSV(book.metadata.theme)}`,
    `Age Group,${escapeCSV(book.metadata.ageLabel)}`,
    `Print Format,${escapeCSV(book.metadata.printFormat)}`,
    `Total Pages,${book.metadata.pageCount}`,
    `Generated At,${escapeCSV(book.metadata.generatedAt)}`,
    `Activities,${escapeCSV(book.metadata.activities.join("; "))}`,
    `Dedication,${escapeCSV(book.metadata.dedication)}`,
    "",
    "Page,Type,Title,Instructions",
    ...book.pages.map((page) =>
      [
        page.pageNumber,
        escapeCSV(page.type),
        escapeCSV(page.title),
        escapeCSV(page.instructions),
      ].join(","),
    ),
  ];

  const csv = rows.join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safeName = book.metadata.title
    .replace(/[^a-z0-9\s-]/gi, "")
    .replace(/\s+/g, "-")
    .toLowerCase();
  a.download = `${safeName}-book-data.csv`;
  a.href = url;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ── Legacy single-page print (kept for backward compatibility) ─────────────────
export function triggerPrint(): void {
  window.print();
}

// ── Border SVG generator for print output ─────────────────────────────────────
function getBorderSvgForPrint(borderStyle: string): string {
  const w = 595; // A4 width in points
  const h = 842; // A4 height in points
  const pad = 12;

  switch (borderStyle) {
    case "plain_thin":
      return `<rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="#1a1a1a" stroke-width="1.5" rx="2"/>`;
    case "plain_thick":
      return `<rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="#1a1a1a" stroke-width="6" rx="2"/>`;
    case "dotted":
      return `<rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="#1a1a1a" stroke-width="3" stroke-dasharray="4 5" rx="2"/>`;
    case "dashed":
      return `<rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="#1a1a1a" stroke-width="3" stroke-dasharray="16 8" rx="2"/>`;
    case "double_line":
      return `<rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="#1a1a1a" stroke-width="2"/>
<rect x="${pad + 8}" y="${pad + 8}" width="${w - pad * 2 - 16}" height="${h - pad * 2 - 16}" fill="none" stroke="#1a1a1a" stroke-width="2"/>`;
    case "zigzag": {
      const top = Array.from({ length: 30 }, (_, i) => {
        const x = pad + i * ((w - pad * 2) / 29);
        const y = i % 2 === 0 ? pad : pad + 12;
        return `${x},${y}`;
      }).join(" ");
      const bottom = Array.from({ length: 30 }, (_, i) => {
        const x = pad + i * ((w - pad * 2) / 29);
        const y = i % 2 === 0 ? h - pad : h - pad - 12;
        return `${x},${y}`;
      }).join(" ");
      return `<polyline points="${top}" fill="none" stroke="#1a1a1a" stroke-width="2.5"/>
<polyline points="${bottom}" fill="none" stroke="#1a1a1a" stroke-width="2.5"/>
<line x1="${pad}" y1="${pad}" x2="${pad}" y2="${h - pad}" stroke="#1a1a1a" stroke-width="2.5"/>
<line x1="${w - pad}" y1="${pad}" x2="${w - pad}" y2="${h - pad}" stroke="#1a1a1a" stroke-width="2.5"/>`;
    }
    case "stars": {
      const starPoints = [
        [pad, pad],
        [w - pad, pad],
        [pad, h - pad],
        [w - pad, h - pad],
        [w / 2, pad],
        [w / 2, h - pad],
        [pad, h / 2],
        [w - pad, h / 2],
      ];
      const starsSvg = starPoints
        .map(([cx, cy]) => {
          const r = 10;
          const pts = Array.from({ length: 10 }, (_, i) => {
            const angle = (i * Math.PI) / 5 - Math.PI / 2;
            const radius = i % 2 === 0 ? r : r * 0.4;
            return `${cx + radius * Math.cos(angle)},${cy + radius * Math.sin(angle)}`;
          }).join(" ");
          return `<polygon points="${pts}" fill="#1a1a1a"/>`;
        })
        .join("\n");
      return `<rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="#1a1a1a" stroke-width="2"/>
${starsSvg}`;
    }
    case "hearts": {
      const heartPositions = [
        [w / 4, pad],
        [w / 2, pad],
        [(3 * w) / 4, pad],
        [w / 4, h - pad],
        [w / 2, h - pad],
        [(3 * w) / 4, h - pad],
        [pad, h / 3],
        [pad, (2 * h) / 3],
        [w - pad, h / 3],
        [w - pad, (2 * h) / 3],
      ];
      const heartsSvg = heartPositions
        .map(
          ([cx, cy]) =>
            `<path d="M${cx} ${cy + 5} Q${cx - 7} ${cy - 5} ${cx} ${cy} Q${cx + 7} ${cy - 5} ${cx} ${cy + 5} Z" fill="#e07060"/>`,
        )
        .join("\n");
      return `<rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="#1a1a1a" stroke-width="2"/>
${heartsSvg}`;
    }
    case "flowers": {
      const flowerPositions = [
        [pad, pad],
        [w - pad, pad],
        [pad, h - pad],
        [w - pad, h - pad],
        [w / 3, pad],
        [(2 * w) / 3, pad],
        [w / 3, h - pad],
        [(2 * w) / 3, h - pad],
        [pad, h / 3],
        [pad, (2 * h) / 3],
        [w - pad, h / 3],
        [w - pad, (2 * h) / 3],
      ];
      const flowersSvg = flowerPositions
        .map(([cx, cy]) => {
          const petals = [0, 60, 120, 180, 240, 300]
            .map((deg) => {
              const r = (deg * Math.PI) / 180;
              const px = cx + 7 * Math.cos(r);
              const py = cy + 7 * Math.sin(r);
              return `<ellipse cx="${px}" cy="${py}" rx="3.5" ry="5.5" transform="rotate(${deg} ${px} ${py})" fill="#0d9488"/>`;
            })
            .join("");
          return `${petals}<circle cx="${cx}" cy="${cy}" r="3" fill="#FFD700"/>`;
        })
        .join("\n");
      return `<rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>
${flowersSvg}`;
    }
    case "polka_dots": {
      const dotPositions: number[][] = [];
      for (let x = pad; x <= w - pad; x += 24) dotPositions.push([x, pad]);
      for (let x = pad; x <= w - pad; x += 24) dotPositions.push([x, h - pad]);
      for (let y = pad + 24; y <= h - pad - 24; y += 24)
        dotPositions.push([pad, y]);
      for (let y = pad + 24; y <= h - pad - 24; y += 24)
        dotPositions.push([w - pad, y]);
      const dotsSvg = dotPositions
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#6366f1"/>`)
        .join("\n");
      return `<rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="#d1d5db" stroke-width="1"/>
${dotsSvg}`;
    }
    case "scalloped": {
      const scallop = (x1: number, y: number, x2: number, dir: number) => {
        const steps = Math.floor((x2 - x1) / 20);
        let d = `M${x1},${y}`;
        for (let i = 0; i < steps; i++) {
          const mx = x1 + (i + 0.5) * 20;
          const ex = x1 + (i + 1) * 20;
          d += ` Q${mx},${y + dir * 12} ${ex},${y}`;
        }
        return d;
      };
      return `<path d="${scallop(pad, pad + 12, w - pad, -1)}" fill="none" stroke="#1a1a1a" stroke-width="2.5"/>
<path d="${scallop(pad, h - pad - 12, w - pad, 1)}" fill="none" stroke="#1a1a1a" stroke-width="2.5"/>
<line x1="${pad}" y1="${pad + 12}" x2="${pad}" y2="${h - pad - 12}" stroke="#1a1a1a" stroke-width="2.5"/>
<line x1="${w - pad}" y1="${pad + 12}" x2="${w - pad}" y2="${h - pad - 12}" stroke="#1a1a1a" stroke-width="2.5"/>`;
    }
    case "bumps": {
      const bump = (x1: number, y: number, x2: number, dir: number) => {
        const steps = Math.floor((x2 - x1) / 16);
        let d = `M${x1},${y}`;
        for (let i = 0; i < steps; i++) {
          const cx = x1 + (i + 0.5) * 16;
          const ex = x1 + (i + 1) * 16;
          d += ` Q${cx},${y + dir * 10} ${ex},${y}`;
        }
        return d;
      };
      return `<path d="${bump(pad, pad + 8, w - pad, -1)}" fill="none" stroke="#1a1a1a" stroke-width="2.5"/>
<path d="${bump(pad, h - pad - 8, w - pad, 1)}" fill="none" stroke="#1a1a1a" stroke-width="2.5"/>
<line x1="${pad}" y1="${pad + 8}" x2="${pad}" y2="${h - pad - 8}" stroke="#1a1a1a" stroke-width="2.5"/>
<line x1="${w - pad}" y1="${pad + 8}" x2="${w - pad}" y2="${h - pad - 8}" stroke="#1a1a1a" stroke-width="2.5"/>`;
    }
    default:
      return `<rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="#1a1a1a" stroke-width="3" rx="2"/>`;
  }
}

function buildPageHTML(
  page: BookPage,
  metadata: GeneratedBook["metadata"],
): string {
  const borderStyle = page.borderStyle ?? metadata.borderStyle ?? "plain_thick";
  const borderSvg = getBorderSvgForPrint(borderStyle);
  const accentColor = getAccentColor(metadata.theme);

  if (page.type === "cover") {
    return `
<div class="print-page" style="background:white;width:100%;min-height:297mm;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;box-sizing:border-box;padding:20mm;">
  <svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible;" viewBox="0 0 595 842" preserveAspectRatio="none">${borderSvg}</svg>
  <div style="position:relative;z-index:1;text-align:center;display:flex;flex-direction:column;align-items:center;gap:16px;">
    <div style="font-size:80px;line-height:1;">${metadata.themeEmoji}</div>
    <h1 style="font-family:sans-serif;font-size:32px;font-weight:900;color:#1a1a1a;text-transform:uppercase;letter-spacing:1px;max-width:400px;text-align:center;margin:0;">${escHtml(page.title)}</h1>
    ${metadata.childName ? `<div style="border:2px dashed #1a1a1a;border-radius:12px;padding:10px 24px;text-align:center;margin-top:8px;"><p style="font-size:10px;color:#555;margin:0 0 4px;letter-spacing:2px;text-transform:uppercase;font-family:sans-serif;">This book belongs to</p><p style="font-size:22px;font-weight:800;color:#1a1a1a;font-family:sans-serif;margin:0;">${escHtml(metadata.childName)}</p></div>` : ""}
    <div style="display:flex;gap:12px;font-size:24px;margin-top:8px;">⭐ 🌈 ✨ 🌈 ⭐</div>
    <p style="font-family:sans-serif;font-size:10px;color:#9ca3af;letter-spacing:2px;text-transform:uppercase;margin-top:4px;">${escHtml(metadata.ageLabel)} · ${escHtml(metadata.theme)}</p>
  </div>
</div>`;
  }

  if (page.type === "coloring") {
    const colors = page.colors ?? [
      { name: "Golden Yellow", hex: "#FFD700" },
      { name: "Forest Green", hex: "#228B22" },
      { name: "Sky Blue", hex: "#87CEEB" },
      { name: "Sunset Orange", hex: "#FF8C00" },
      { name: "Sandy Beige", hex: "#F5DEB3" },
    ];
    const seriesLabel = page.seriesLabel ?? "LITTLE ARTIST'S COLORING QUEST";
    const referenceEmoji = page.referenceEmoji ?? "🎨";
    const referenceLabel = page.referenceLabel ?? page.title;
    const story =
      page.story ??
      "A wonderful character lives in a colorful world full of adventure and imagination.";
    const instruction = page.instructions ?? "USE YOUR BRIGHTEST CRAYONS!";

    const colorSwatches = colors
      .slice(0, 5)
      .map(
        (c) =>
          `<div style="display:flex;align-items:center;gap:6px;margin-bottom:5px;">
        <div style="width:14px;height:14px;border-radius:3px;background:${c.hex};border:1px solid #d1d5db;flex-shrink:0;"></div>
        <span style="font-size:10px;color:#374151;font-family:sans-serif;white-space:nowrap;">${escHtml(c.name)}</span>
      </div>`,
      )
      .join("");

    return `
<div class="print-page" style="background:white;width:100%;min-height:297mm;display:flex;flex-direction:column;position:relative;box-sizing:border-box;padding:14mm 12mm;">
  <svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible;" viewBox="0 0 595 842" preserveAspectRatio="none">${borderSvg}</svg>
  <div style="position:relative;z-index:1;display:flex;flex-direction:column;height:100%;gap:8px;">
    
    <!-- Series + page number -->
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span style="font-size:8px;letter-spacing:3px;color:${accentColor};font-family:sans-serif;text-transform:uppercase;font-weight:700;">${escHtml(seriesLabel)}</span>
      <span style="font-size:10px;color:#9ca3af;font-family:monospace;">#${page.pageNumber}</span>
    </div>

    <!-- Title -->
    <h2 style="text-align:center;font-size:20px;font-weight:900;color:#1a1a1a;margin:0;text-transform:uppercase;letter-spacing:0.5px;font-family:sans-serif;line-height:1.2;">${escHtml(page.title)}</h2>

    <!-- Reference + Colors row -->
    <div style="display:flex;gap:12px;align-items:flex-start;">
      <div style="flex-shrink:0;width:110px;">
        <div style="font-size:8px;font-weight:700;color:${accentColor};letter-spacing:1.5px;text-transform:uppercase;margin-bottom:4px;font-family:sans-serif;">COLOR REFERENCE</div>
        <div style="width:110px;height:72px;border-radius:8px;border:1.5px solid #e5e7eb;display:flex;align-items:center;justify-content:center;font-size:44px;background:${colors[0].hex}22;">
          ${referenceEmoji}
        </div>
        <div style="margin-top:4px;background:${accentColor};color:white;border-radius:99px;font-size:8px;font-weight:700;text-align:center;padding:3px 6px;font-family:sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
          ${escHtml(referenceLabel.length > 18 ? `${referenceLabel.substring(0, 16)}…` : referenceLabel)}
        </div>
      </div>

      <div style="flex:1;">
        <div style="font-size:8px;font-weight:700;color:${accentColor};letter-spacing:1.5px;text-transform:uppercase;margin-bottom:4px;font-family:sans-serif;">COLOR SUGGESTIONS</div>
        ${colorSwatches}
      </div>
    </div>

    <!-- Illustration zone (large white area) -->
    <div style="flex:1;border:2px solid #f3f4f6;border-radius:8px;display:flex;align-items:center;justify-content:center;min-height:140mm;background:white;">
      <div style="text-align:center;color:#d1d5db;font-family:sans-serif;font-size:36px;">
        ${referenceEmoji}<br>
        <span style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#e5e7eb;">Color me!</span>
      </div>
    </div>

    <!-- Story block -->
    <div style="background:#f9fafb;border-radius:8px;padding:10px 14px;border:1px solid #f3f4f6;">
      <p style="font-size:10.5px;font-style:italic;color:#374151;margin:0;text-align:center;line-height:1.6;font-family:Georgia,serif;">
        &ldquo;${escHtml(story.length > 220 ? `${story.substring(0, 218)}…` : story)}&rdquo;
      </p>
    </div>

    <!-- Instruction line -->
    <div style="text-align:center;font-size:8.5px;letter-spacing:2px;color:${accentColor};font-family:sans-serif;text-transform:uppercase;font-weight:700;">
      ${escHtml(instruction.toUpperCase())}
    </div>
  </div>
</div>`;
  }

  if (page.type === "certificate") {
    return `
<div class="print-page" style="background:white;width:100%;min-height:297mm;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;box-sizing:border-box;padding:20mm;">
  <svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible;" viewBox="0 0 595 842" preserveAspectRatio="none">${borderSvg}</svg>
  <div style="position:relative;z-index:1;border:3px double #1a1a1a;border-radius:12px;padding:30px;text-align:center;max-width:420px;width:100%;">
    <div style="font-size:48px;margin-bottom:12px;">🏆</div>
    <div style="font-size:10px;letter-spacing:4px;color:#555;font-family:sans-serif;text-transform:uppercase;margin-bottom:16px;">Certificate of Achievement</div>
    <div style="font-size:14px;color:#1a1a1a;font-family:sans-serif;margin-bottom:8px;">This certifies that</div>
    <div style="border-bottom:2px solid #1a1a1a;padding-bottom:6px;margin-bottom:12px;font-size:24px;font-weight:800;font-family:sans-serif;color:#1a1a1a;min-width:260px;">${escHtml(metadata.childName || "________________________")}</div>
    <div style="font-size:13px;color:#333;font-family:sans-serif;line-height:1.8;margin-bottom:20px;">has successfully completed<br><strong>${escHtml(metadata.title)}</strong></div>
    <div style="display:flex;justify-content:space-around;width:100%;">
      <div style="text-align:center;"><div style="border-top:1px solid #1a1a1a;padding-top:4px;font-size:10px;color:#555;font-family:sans-serif;min-width:100px;">Date</div></div>
      <div style="text-align:center;"><div style="border-top:1px solid #1a1a1a;padding-top:4px;font-size:10px;color:#555;font-family:sans-serif;min-width:100px;">Signature</div></div>
    </div>
  </div>
</div>`;
  }

  // Generic pages (tracing, puzzle, stepByStep, shading)
  const typeLabels: Record<string, string> = {
    tracing: "✏️ Tracing Page",
    puzzle: "🧩 Puzzle Page",
    stepByStep: "📐 Step-by-Step Drawing",
    shading: "🎨 Shading Exercise",
  };

  return `
<div class="print-page" style="background:white;width:100%;min-height:297mm;display:flex;flex-direction:column;position:relative;box-sizing:border-box;padding:14mm 12mm;">
  <svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible;" viewBox="0 0 595 842" preserveAspectRatio="none">${borderSvg}</svg>
  <div style="position:relative;z-index:1;display:flex;flex-direction:column;height:100%;gap:10px;">
    <div style="text-align:center;padding-bottom:8px;border-bottom:1px dashed #e5e7eb;">
      <h2 style="font-size:18px;font-weight:800;color:#1a1a1a;margin:0;font-family:sans-serif;">${escHtml(page.title)}</h2>
      <p style="font-size:11px;color:#6b7280;margin:4px 0 0;font-family:sans-serif;">${escHtml(page.instructions)}</p>
    </div>
    <div style="flex:1;display:flex;align-items:center;justify-content:center;font-size:64px;color:#e5e7eb;">
      ${typeLabels[page.type] ?? "📄"}
    </div>
    <div style="text-align:right;font-size:11px;color:#9ca3af;font-family:monospace;">Page ${page.pageNumber}</div>
  </div>
</div>`;
}

function escHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getAccentColor(theme: string): string {
  const t = theme.toLowerCase();
  if (t.includes("vehicle")) return "#2563eb";
  if (t.includes("nature")) return "#16a34a";
  if (t.includes("fantasy")) return "#7c3aed";
  if (t.includes("plants")) return "#4CAF50";
  if (t.includes("space")) return "#6366f1";
  if (t.includes("ocean")) return "#0891b2";
  if (t.includes("dinosaur")) return "#0d9488";
  if (t.includes("bugs") || t.includes("insects")) return "#d97706";
  if (t.includes("fairy")) return "#ec4899";
  return "#0d9488";
}

// ── Multi-page PDF print ───────────────────────────────────────────────────────
export function printFullBook(book: GeneratedBook): void {
  const printId = "smartcolor-print-root";
  let existing = document.getElementById(printId);
  if (existing) existing.remove();

  const container = document.createElement("div");
  container.id = printId;
  container.style.cssText =
    "position:fixed;top:0;left:0;width:100%;z-index:-9999;visibility:hidden;";
  document.body.appendChild(container);

  // Build all pages as HTML strings
  const pagesHTML = book.pages
    .map((page) => buildPageHTML(page, book.metadata))
    .join("\n");

  container.innerHTML = `
    <style>
      @media print {
        body > *:not(#smartcolor-print-root) { display:none !important; }
        #smartcolor-print-root { display:block !important; position:static !important; visibility:visible !important; z-index:auto !important; }
        .print-page { page-break-after:always; page-break-inside:avoid; width:210mm; min-height:297mm; margin:0; padding:0; }
        .print-page:last-child { page-break-after:auto; }
      }
      #smartcolor-print-root .print-page {
        width: 210mm;
        min-height: 297mm;
        margin: 0 auto 0;
        box-sizing: border-box;
        background: white;
        position: relative;
      }
    </style>
    ${pagesHTML}
  `;

  // Show it
  container.style.visibility = "visible";
  container.style.zIndex = "9999";
  container.style.position = "fixed";
  container.style.overflow = "auto";
  container.style.background = "white";

  requestAnimationFrame(() => {
    window.print();
    // After print dialog closes, hide the container
    setTimeout(() => {
      container.style.visibility = "hidden";
      container.style.zIndex = "-9999";
    }, 2000);
  });
}
