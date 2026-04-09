# slidev-theme-stripe

Stripe-inspired theme for [Slidev](https://sli.dev) -- dark navy covers, gradient accents, metric cards, data-dense layouts for internal analytics and engineering slides.

## Install

```bash
npm install github:leonchike/slidev-theme-stripe
```

## Usage

Set the theme in your `slides.md` frontmatter:

```yaml
---
theme: stripe
---
```

## Slide types

The theme provides three slide types via CSS classes, plus data components for metrics-focused content.

### Cover slide

```markdown
<div class="cover-slide">
<div>

# Your Title

Optional subtitle here

</div>
<div class="brand">Team Name</div>
</div>
```

Deep dark navy background with a purple-to-cyan gradient accent line at the top. White semibold title.

### Section slide (transition)

```markdown
<div class="section-slide gradient">
<div class="chapter-pill">Chapter Label</div>

# Section Title

</div>
```

Color classes: `gradient` (purple-to-cyan -- signature look), `purple`, `navy`, `dark`

### Body slide (content)

```markdown
<div class="body-header">
<div class="chapter-pill">Chapter Label</div>

# Page Title

</div>

<div class="two-col">
<div>

## Left Column

Content here.

</div>
<div>

## Right Column

Content here.

</div>
</div>
```

Light blue-gray background. Chapter pill uses Stripe purple.

## Data components

### Metric cards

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
<div class="delta negative">-8ms vs Q3</div>
</div>
</div>
```

Large purple numbers with uppercase labels and trend indicators.

### Badges

```markdown
<span class="badge">Default</span>
<span class="badge success">Healthy</span>
<span class="badge warning">Degraded</span>
```

### Data table

```markdown
<div class="data-table">

| Column A | Column B |
|---|---|
| Value | Status |

</div>
```

Enhanced table with uppercase headers and subtle row tinting.

### Gradient text

```markdown
<span class="gradient-text" style="font-weight: 700;">$6.68M</span>
```

Purple-to-cyan gradient applied as text color for key metrics.

## Slide sequencing

Each topic follows the pattern: **Section Slide** (colored) then **Body Slide(s)** (light).

```
1. Cover Slide
2. Section Slide (gradient)   -> topic intro
3. Body Slide                 -> topic content with metrics
4. Section Slide (purple)     -> next topic
5. Body Slide                 -> next topic content
...
```

## Development

```bash
npm install
npm run dev    # Preview example.md
```

## Design reference

See [DESIGN_SKILL.md](./DESIGN_SKILL.md) for detailed LLM-consumable instructions on applying this theme.
