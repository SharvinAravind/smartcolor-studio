# SmartColor Studio

## Current State
The app generates coloring books with SVG-based illustrations and a professional layout. Text metadata (title, story, instruction, colors) is enriched via OpenRouter/Gemini API. Images are static SVGs selected by theme and subject index. The layout shows a title, color reference panel, color suggestions grid, main B&W illustration, story block, and instruction line.

## Requested Changes (Diff)

### Add
- `generatePageImages()` function in `openrouterApi.ts` calling OpenRouter → DALL-E 3 (`openai/dall-e-3`) to produce one colorful image per coloring page
- `imageUrl` field on `BookPage` interface for storing the generated image URL
- Image generation triggered in `BookViewer.tsx` alongside metadata enrichment
- Fallback to existing SVG if image generation fails

### Modify
- `BookPageRenderer.tsx` → `ProfessionalColoringPage`:
  - Title: increase to 20–22px, 900 weight, accent color, uppercase, prominent placement
  - Story: increase to 13px, consistent paragraph structure, italic style, proper line-height
  - Reference image panel: show `imageUrl` as `<img>` (full color, small 80×60) if available; fall back to filtered SVG
  - Main illustration: show `imageUrl` as `<img>` (grayscale filter, large centered) if available; fall back to SVG
  - Padding/overflow: ensure all elements have strict `box-sizing: border-box`, `overflow: hidden`, and inner padding respects border insets so nothing overflows the visible border

### Remove
- Nothing removed; SVG illustrations remain as fallback

## Implementation Plan
1. Add `imageUrl?: string` to `BookPage` interface in `bookGenerator.ts`
2. Add `generatePageImages()` to `openrouterApi.ts` calling `https://openrouter.ai/api/v1/images/generations` with DALL-E 3
3. Update `BookViewer.tsx` to call `generatePageImages` and patch `enrichedPages` with `imageUrl` per page
4. Update `BookPageRenderer.tsx` layout: larger title, larger story font, image-based illustration with fallback
