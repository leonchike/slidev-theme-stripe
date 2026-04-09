# Stripe-Style Slidev Presentation Theme

You are creating slides using Slidev with a custom theme inspired by Stripe's presentation design language. This theme features deep dark navy cover slides with gradient accents, vivid purple-to-cyan gradient section dividers, light blue-gray body pages for data-dense content, tight semibold sans-serif headings, metric cards, badges, data tables, and a professional bold data-forward aesthetic. Follow these rules exactly when building or modifying slides.

## Setup

The presentation uses `theme: none` in frontmatter. All visual styling comes from `style.css`. Do not use any other Slidev theme.

```yaml
---
theme: none
title: Your Title Here
highlighter: shiki
drawings:
  persist: false
transition: fade
---
```

When this theme is installed as an npm package (`slidev-theme-stripe`), use `theme: stripe` instead of `theme: none`, and the `style.css` is loaded automatically.

## Slide Types

There are exactly three slide types. Each uses specific CSS classes applied via `<div>` wrappers inside the markdown. Do not use Slidev's built-in `layout:` frontmatter -- it will conflict with these custom classes.

---

### 1. Cover Slide

Full-bleed deep dark navy (`#061b2e`) background filling the entire viewport. A subtle purple-to-cyan gradient accent line at the top. Large white semibold title. Optional subtitle paragraph in muted light text. Brand name anchored to bottom-left. Used only as the first slide in a deck.

```markdown
<div class="cover-slide">
<div>

# Your Presentation Title

Optional subtitle or context line here

</div>
<div class="brand">Your Team Name</div>
</div>
```

**Rules:**
- Title should be short -- 3 to 8 words maximum
- Subtitle is optional -- one sentence max, provides context (date, audience, scope)
- The brand text is a short team or org identifier (e.g. "Platform Engineering")
- The cover div uses `position: absolute; inset: 0` to fill the slide -- do not override this
- The gradient accent line is automatic via `::before` pseudo-element

---

### 2. Section Slide (Transition)

Full-bleed bold background filling the entire viewport. A bordered pill label ("chapter pill") identifies the section. A large semibold title is anchored to the bottom-left. Use these to introduce each major section of the deck.

```markdown
<div class="section-slide gradient">
<div class="chapter-pill">Chapter Label</div>

# Section Title

</div>
```

**Available color classes:** `gradient` (purple-to-cyan -- the signature look), `purple` (`#635bff`), `navy` (`#0a2540`), `dark` (near-black `#07131f`)

**Rules:**
- Always include a `chapter-pill` div with a short label (1-2 words)
- Title should be short and descriptive (2-6 words)
- Do not add body text, lists, or code blocks to section slides
- Vary the color class across sections for visual rhythm -- `gradient` is the signature look, use it for the most important section
- Content is anchored to bottom-left by design; do not change the positioning
- The section div uses `position: absolute; inset: 0` to fill the slide -- do not override this
- All section slides have white text -- do not override colors

---

### 3. Body Slide (Content)

Light blue-gray (`#f6f9fc`) background with generous padding. Starts with a chapter header (pill + large semibold h1), followed by content. The chapter pill on body slides uses Stripe purple for border and text color. This is where all substantive content lives.

```markdown
<div class="body-header">
<div class="chapter-pill">Chapter Label</div>

# Page Title

</div>

<div class="two-col">
<div>

## Left Column Heading

Body text goes here.

- Bullet point one
- Bullet point two

</div>
<div>

## Right Column Heading

More content here. Tables, code blocks, metric cards.

</div>
</div>
```

**Rules:**
- Always start with a `body-header` div containing the same chapter pill text as the preceding section slide
- The h1 in body-header should match or closely echo the section slide title
- Always use the `two-col` wrapper for body content -- do not use single-column layouts
- Each column should have its own h2 subheading
- Keep text concise -- this is a presentation, not a document
- Exception: metric-row can span full width above the two-col grid (see Data Components below)

---

## Slide Sequencing Pattern

Every major topic follows this two-slide pattern:

```
Section Slide (colored, full-bleed) -> Body Slide(s) (light, content)
```

A typical deck:

```
1. Cover Slide                        (dark navy)
2. Section Slide                      (gradient)    -> introduces first topic
3. Body Slide                         (light)       -> first topic content
4. Section Slide                      (purple)      -> introduces second topic
5. Body Slide                         (light)       -> second topic content
6. Section Slide                      (navy)        -> introduces third topic
7. Body Slide                         (light)       -> third topic content
8. Section Slide                      (dark)        -> introduces fourth topic
9. Body Slide                         (light)       -> fourth topic content
```

You can have multiple body slides for a single section if the content requires it. Keep the same chapter pill label across all body slides in a section.

---

## Typography Rules

| Element | Font | Weight | Size | Usage |
|---|---|---|---|---|
| **h1** | Inter (sans-serif) | 600 (semibold) | 2.4rem body / 3.2rem cover | Cover title, section title, body-header title only |
| **h2** | Inter (sans-serif) | 600 (semibold) | 1.15rem | Column subheadings inside `two-col` |
| **h3** | Inter (sans-serif) | 600 (semibold) | 0.95rem | Sub-sections within a column (use sparingly) |
| **Body** | Inter (sans-serif) | 400 (regular) | 0.88rem | Paragraphs, list items |
| **Bold** | Inter (sans-serif) | 700 (bold) | inherit | Key terms, component names, emphasis |
| **Inline code** | JetBrains Mono | 500 | 0.82em | API paths, config values, service names |

**Critical rules:**
- Never use h1 inside the `two-col` body area -- only in cover-slide, section-slide, and body-header
- Keep body text to 1-3 short paragraphs per column
- Use `**bold**` for emphasis, especially for introducing named components or metrics
- Letter-spacing is tight on headings (-0.02em to -0.03em) -- this is key to the Stripe look

---

## Data Components

These components are designed for data-heavy, metrics-focused slides. They are KEY differentiators for this theme.

### Metric Cards

Display KPI values in visually prominent cards with optional trend indicators.

```markdown
<div class="metric-row">
<div class="metric-card">
<div class="value">99.98%</div>
<div class="label">Uptime</div>
<div class="delta">0.03% vs Q3</div>
</div>
<div class="metric-card">
<div class="value">42ms</div>
<div class="label">P50 Latency</div>
<div class="delta">-8ms vs Q3</div>
</div>
<div class="metric-card">
<div class="value">3.2B</div>
<div class="label">API Calls</div>
<div class="delta">18% vs Q3</div>
</div>
</div>
```

**Rules:**
- `metric-row` is a flex container -- place 2-4 metric cards per row
- `.value` is the large number (2.8rem, bold, Stripe purple)
- `.label` is a short uppercase descriptor
- `.delta` shows change -- green by default (positive). Add class `negative` for red negative changes
- Delta automatically prepends `+` unless `.negative` class is used
- Metric cards can span full width above `two-col` or be placed inside a column
- Keep values short: use abbreviations like 3.2B, $4.2M, 42ms

### Badges

Inline status indicators for tables and lists.

```markdown
<span class="badge">Default</span>
<span class="badge success">Healthy</span>
<span class="badge warning">Degraded</span>
```

**Rules:**
- Default badge: Stripe purple background, white text
- `.success`: Green background
- `.warning`: Orange background
- Best used inside table cells for status columns
- Keep badge text to 1-2 words

### Data Table

Enhanced table styling for data-heavy content.

```markdown
<div class="data-table">

| Column A | Column B | Column C |
|---|---|---|
| **Row one** | Value | Status |
| **Row two** | Value | Status |

</div>
```

**Rules:**
- Wrap standard markdown table in a `<div class="data-table">` container
- Headers are uppercase, smaller, with letter-spacing -- designed for data columns
- Subtle alternating row tinting for readability
- Best for 4-8 rows with 3-5 columns

### Gradient Text

Apply the signature purple-to-cyan gradient as text color for emphasis.

```markdown
<span class="gradient-text" style="font-weight: 700; font-size: 1.1rem;">$6.68M</span>
```

**Rules:**
- Use sparingly -- one or two instances per slide maximum
- Best for highlighting a key metric, total, or headline number
- Always set font-weight and font-size inline since the span inherits from parent
- Do not use on long text blocks -- only short values or phrases

---

## Code Blocks

Code blocks render with a light blue-gray background (`#f0f3f7`) and dark navy text (`#0a2540`). All Shiki syntax highlighting colors are overridden to this single dark color for a clean, monochrome look. Blocks have a subtle light border.

**Best practices:**
- Keep blocks to 15 lines or fewer
- Use for architecture diagrams (ASCII art), data summaries, API schemas, or short code snippets
- Do not use for long source code listings -- summarize instead
- Do not attempt to use syntax highlighting colors -- the theme forces all tokens to dark navy

```
GET /v1/payments/:id
Content-Type: application/json

{ "id": "pay_1234",
  "amount": 2500,
  "currency": "usd",
  "status": "succeeded" }
```

---

## Tables

Tables are clean and minimal: transparent background, semibold bottom border on header, thin `#e3e8ee` separators between rows, no alternating row colors (unless wrapped in `.data-table`).

```markdown
| Column A | Column B |
|---|---|
| **Row label** | Description text |
| **Row label** | Description text |
```

Keep tables to 8 rows or fewer. If you need more, split across slides.

---

## Lists

Unordered lists use standard filled disc bullets in secondary gray. Do not use custom bullet characters or emoji.

```markdown
- **Bold lead** -- followed by description text
- Another item
- A third item
```

---

## Color Palette Reference

| Token | Hex | Usage |
|---|---|---|
| `--st-white` | `#ffffff` | Metric card backgrounds |
| `--st-bg-dark` | `#0a2540` | Navy section slides |
| `--st-bg-darker` | `#061b2e` | Cover slide background |
| `--st-surface` | `#0d2f4f` | Elevated surfaces on dark |
| `--st-bg-light` | `#f6f9fc` | Body slide background |
| `--st-text-primary` | `#0a2540` | Body text, headings |
| `--st-text-secondary` | `#425466` | Secondary labels, table headers |
| `--st-text-tertiary` | `#8898aa` | Muted text, page numbers |
| `--st-text-on-dark` | `#ffffff` | Text on dark/colored slides |
| `--st-text-on-dark-muted` | `rgba(255,255,255,0.55)` | Subtitle text on cover |
| `--st-purple` | `#635bff` | THE brand color -- badges, pills, values, links |
| `--st-cyan` | `#00d4ff` | Gradient end, accent |
| `--st-green` | `#09825d` | Success badges, positive deltas |
| `--st-pink` | `#ff5caa` | Gradient accent (available) |
| `--st-orange` | `#f59e0b` | Warning badges |
| `--st-border-light` | `#e3e8ee` | Table borders, card borders, code borders |
| `--st-border-dark` | `#1a3a5c` | Borders on dark backgrounds |
| `--st-code-bg` | `#f0f3f7` | Code block background |
| `--st-code-text` | `#0a2540` | Code block text |

---

## CSS Architecture Notes

These details are important if you need to debug layout issues:

- **Full-bleed slides**: Cover and section slides use `position: absolute; inset: 0` to fill the entire slide viewport. The parent `.slidev-layout` has its padding zeroed via `.slidev-layout:has(.cover-slide)` and `.slidev-layout:has(.section-slide)`.
- **Cover gradient line**: The gradient accent on the cover is a `::before` pseudo-element with `height: 4px` and the purple-to-cyan gradient.
- **Shiki override**: Syntax highlighting token colors are force-overridden to `--st-code-text` using `.slidev-layout pre .shiki span { color: var(--st-code-text) !important; }`.
- **Font loading**: Google Fonts are imported in `style.css` for Inter and JetBrains Mono.
- **Gradient text**: Uses `background-clip: text` with `-webkit-text-fill-color: transparent` -- requires `display: inline` to work correctly.

---

## Things to Avoid

- **Do not** use Slidev's built-in layout frontmatter (`layout: cover`, `layout: section`, `layout: two-cols`, etc.). Use the custom div classes described above.
- **Do not** use warm or earth-tone colors. This theme uses cool navy, purple, and cyan.
- **Do not** add emojis, icons, or decorative SVG elements.
- **Do not** use single-column body layouts. Always use the `two-col` grid (exception: full-width metric-row above the grid).
- **Do not** put more than ~120 words per column. Add another body slide if needed.
- **Do not** use h1 anywhere except inside `cover-slide`, `section-slide`, and `body-header` divs.
- **Do not** apply custom font colors or inline color styles (exception: `gradient-text` span). Let the theme handle all colors.
- **Do not** manually number slides. Slidev handles page numbers automatically.
- **Do not** use `---` as a visual horizontal rule inside a slide. In Slidev, `---` on its own line is a slide separator.
- **Do not** override `position`, `inset`, or `padding` on `.cover-slide` or `.section-slide` divs.
- **Do not** overuse `gradient-text` -- one or two instances per slide is the maximum.
- **Do not** use serif fonts. This theme is entirely sans-serif (Inter).

---

## File Structure

When used directly (not as an npm theme):

```
presentation/
├── slides.md          # All slide content
├── style.css          # Theme styles (do not modify)
├── package.json       # Slidev CLI + theme dependencies
└── DESIGN_SKILL.md    # This file
```

**Commands:**
- `npm run dev` -- Start dev server with hot reload
- `npm run build` -- Build static SPA to `dist/`
- `npm run export` -- Export slides to PDF
