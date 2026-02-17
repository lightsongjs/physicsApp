# Fizica pentru clasa a VI-a — Project Guide

Interactive physics learning app for 6th grade students.
Built with Astro 5, Tailwind CSS 4, and Marked.

## Content Architecture

Five collections defined in `src/content.config.ts`:

- **chapters** — `src/content/chapters/*.md` — Main chapters (Mecanică, Fenomene termice, etc.)
- **sections** — `src/content/sections/*.md` — Sections within chapters
- **topics** — `src/content/topics/*.md` — Individual physics topics (Density, Mass, Volume, etc.)
- **formulas** — `src/content/formulas/*.md` — Physics formulas reference
- **labs** — `src/content/labs/*.md` — Laboratory experiments

### Hierarchy

```
Chapter (Fenomene termice)
  └── Section (Temperatura și măsurarea ei)
      └── Topic (Ce este temperatura?)
      └── Topic (Termoscopul și Termometrul)
      └── Topic (Scările de temperatură)
```

## Topic Categories

| Category | Description |
|----------|-------------|
| `mechanics` | Mass, Density, Volume, Force, etc. |
| `thermodynamics` | Temperature, Heat, Thermal expansion |
| `electricity` | Current, Voltage, Resistance |
| `optics` | Light, Reflection, Refraction |
| `general` | General physics concepts |

---

## Topic File Template

Path: `src/content/topics/{slug}.md`

**CRITICAL:** Section headings must be **exactly** as shown and in this **exact order**.

### For topics WITH formulas:

```markdown
---
title: "Densitatea"
symbol: "ρ"
icon: "science"
formula: "ρ = m / V"  # Use / for fractions - will be displayed as proper fraction
section: "section-slug"
order: 1
---

## Formula

- **ρ** (rho) = densitatea (kg/m³)
- **m** = masa (kg)
- **V** = volumul (m³)

NOTE: Do NOT write the formula again in markdown - it's already in frontmatter and will be displayed automatically as a fraction. Do NOT include "Unde:" label.

## Definiție

[Definition paragraph - what is this concept]

## Caracteristici cheie

- Bullet point 1
- Bullet point 2
- Bullet point 3

## Problemă rezolvată

**Întrebare:** [Question text]

**Date:**
- m = 100g
- V = 50cm³

**Formula:** ρ = m / V

**Rezolvare pas cu pas:**
1. Step 1
2. Step 2

**Răspuns:** [Final answer]

## Curiozitate

[Interesting fun fact]

## Verifică-ți cunoștințele

**Întrebare:** [Quiz question]

a) Wrong option
b) Correct option *
c) Wrong option

NOTE: Mark the correct answer with `*` at the end. Do NOT include a separate "Răspuns corect:" line.
```

### Display Rules (CRITICAL - FOLLOW EXACTLY):

#### 1. **Formula Section** - MUST come FIRST for topics with formulas

**Rendering:**
- Formula is displayed as a **mathematical fraction** inside a blue card
- Example: `ρ = m / V` renders as:
  ```
  ρ = m
      ─
      V
  ```
- The `/` in frontmatter automatically creates a fraction display
- Variable explanations appear **in the same card** below the formula
- **NO "Unde:" label** - just the variable list directly

**Frontmatter:**
```yaml
formula: "ρ = m / V"  # Will display as fraction
symbol: "ρ"           # Left side of equation
```

**Markdown:**
```markdown
## Formula

- **ρ** (rho) = densitatea (kg/m³)
- **m** = masa (kg)
- **V** = volumul (m³)
```

**DO NOT:**
- ❌ Write the formula again in markdown (it's in frontmatter)
- ❌ Include "Unde:" label
- ❌ Use plain text like "m/V" - always use `/` for fractions

#### 2. **Definition** - MUST come SECOND
- Clear, concise explanation of what the concept is
- 1-2 paragraphs maximum

#### 3. **Characteristics** - MUST be THIRD
- **MUST be bullet points** (markdown list with `-`)
- Will render with blue `•` bullet symbols
- Keep items concise (1 line each)

#### 4. **Everything else** - In order:
- Problemă rezolvată
- Curiozitate
- Verifică-ți cunoștințele

### For topics WITHOUT formulas:

Same structure but skip the Formula section and start with Definition.

### Critical formatting rules

1. **Frontmatter**: All fields are required except `symbol` and `formula`
2. **Section headings**: Must match exactly (Romanian with diacritics)
3. **Icons**: Use Material Symbols names (science, balance, inventory_2, etc.)
4. **Order**: Used for sorting on home page

---

## Formula File Template

Path: `src/content/formulas/{slug}.md`

```markdown
---
title: "Densitatea"
formula: "ρ = m / V"
variables:
  - symbol: "ρ"
    name: "Densitatea"
    unit: "kg/m³"
  - symbol: "m"
    name: "Masa"
    unit: "kg"
  - symbol: "V"
    name: "Volumul"
    unit: "m³"
category: "mechanics"
order: 1
---

[Additional explanation in markdown]
```

---

## Lab File Template

Path: `src/content/labs/{slug}.md`

```markdown
---
title: "Măsurarea densității"
description: "Determină densitatea unor obiecte folosind balanța și cilindrul gradat."
difficulty: "easy"
duration: "30 minute"
materials:
  - "Balanță"
  - "Cilindru gradat"
  - "Apă"
  - "Obiecte diverse"
order: 1
---

## Scop

[Lab purpose]

## Materiale necesare

[Auto-generated from frontmatter]

## Procedură

1. Step 1
2. Step 2

## Observații

[Observations]

## Concluzii

[Conclusions]
```

---

## Routing

| URL | Source |
|-----|--------|
| `/` | `src/pages/index.astro` |
| `/topics/[topic]` | `src/pages/topics/[topic].astro` |
| `/formulas` | `src/pages/formulas/index.astro` |
| `/labs` | `src/pages/labs/index.astro` |
| `/profile` | `src/pages/profile.astro` |

## Tech Stack

- **Astro 5** (static output)
- **Tailwind CSS 4** + Typography plugin
- **Marked** for markdown → HTML
- **Lexend** font, Material Symbols Outlined icons
- Primary color: `#257bf4`

## Design Principles

- Mobile-first (max-width: 28rem / 448px)
- Dark mode support
- Material Design icons
- Clean, educational interface
- Interactive elements (quizzes, formulas)

## Formula Display Examples

### Simple formula (no fraction):
```yaml
formula: "F = m × a"
```
Displays as: **F = m × a**

### Fraction formula:
```yaml
formula: "ρ = m / V"
```
Displays as:
```
     m
ρ = ───
     V
```

### Complex fraction:
```yaml
formula: "v = Δs / Δt"
```
Displays as:
```
     Δs
v = ────
     Δt
```

## Interactive Quiz Component

### How It Works

The quiz uses an **interactive card flip animation** for engaging learning:

1. **Question Display**: Shows question with clickable answer options (a, b, c)
2. **User Clicks**: Student selects an answer
3. **Card Flips**: Smooth 0.6s flip animation reveals result
4. **Feedback**:
   - ✅ **Correct**: Green circle with checkmark + "Corect! Felicitări!"
   - ❌ **Incorrect**: Red circle with X + "Greșit! Încearcă din nou!"
5. **Show Answer**: Displays correct answer in blue info box
6. **Try Again**: Button to flip card back and retry

### Quiz Format

```markdown
## Verifică-ți cunoștințele

**Întrebare:** Question text here?

- Wrong answer
- Correct answer *
- Wrong answer
```

**CRITICAL RULES:**
- Use **bullet points (`-`)** for options
- Mark the **correct answer with `*`** at the end
- DO NOT include a separate "Răspuns corect:" line
- Keep options concise (1 line each)
- Only ONE correct answer per question
- Options displayed as separate clickable cards (no a, b, c labels shown)

### Component Location

`src/components/Quiz.astro` - Interactive quiz component with:
- Vanilla JavaScript for interactivity
- CSS flip animations
- Material Design icons
- Responsive mobile-first design

### Best Practices

1. **Clear Questions**: Make questions specific and unambiguous
2. **Reasonable Options**: All options should be plausible

---

## Simple Table Format

Creating tables in markdown is simplified with a custom format that requires **no dashes or complex syntax**.

### How to Create Tables

```markdown
::table
Header1 | Header2 | Header3
Data row 1 col 1 | Data row 1 col 2 | Data row 1 col 3
Data row 2 col 1 | Data row 2 col 2 | Data row 2 col 3
::
```

### Example

```markdown
## Temperaturi de referință

::table
Eveniment | Celsius | Fahrenheit | Kelvin
Zero absolut | -273.15°C | -459.67°F | 0 K
Topirea gheții | 0°C | 32°F | 273.15 K
Temperatura camerei | 20°C | 68°F | 293.15 K
::
```

### Features

- ✅ **Simple syntax** - No dashes (`|---|---|`) needed
- ✅ **First row** = Headers (styled with primary color background)
- ✅ **Following rows** = Data
- ✅ **Automatic styling** - Alternating row colors (white/gray)
- ✅ **Responsive** - Scrollable on small screens
- ✅ **Dark mode** - Automatically adapts to dark theme

### Where to Use

Tables can be used in any markdown section:
- **Problemă rezolvată** - For data tables or result comparisons
- **Generic sections** - Like "Temperaturi de referință", "Unități și conversii"
- **Caracteristici** - For structured comparison data
- **Any custom section** - Tables work anywhere in topic content

### Rendering

Tables are automatically converted to styled HTML tables with:
- Border between all cells
- Header row with primary color background
- Alternating row colors for readability
- Full width with horizontal scroll if needed
- Dark mode support

---
3. **One Concept**: Test one concept per question
4. **Concise Text**: Keep options short (under 60 characters)
5. **Educational**: Wrong answers should teach something too

## Important Notes

1. **Hot Module Reloading**: Changes to `.md` files auto-reload in browser
2. **No build needed** during development - just edit and save
3. **Build for production**: `npm run build` creates static files in `dist/`
4. **Formula fractions**: Always use `/` in formula frontmatter for automatic fraction rendering
5. **Bullet points**: Use standard markdown `-` for lists - they auto-style with blue bullets
6. **Section order**: Formula → Definition → Characteristics → Problems → Fun Facts → Quiz
7. **Interactive Quiz**: Mark correct answer with `*` - automatic card flip on click
