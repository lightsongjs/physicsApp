# Fizica pentru clasa a VI-a

Interactive physics learning app for 6th grade students, built with Astro 5, Tailwind CSS 4, and Marked.

## Project Structure

```
├── src/
│   ├── content/
│   │   ├── topics/        # Physics topics (Density, Mass, Volume, etc.)
│   │   ├── formulas/      # Physics formulas collection
│   │   └── labs/          # Laboratory experiments
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── TopicLayout.astro
│   ├── lib/               # Utility functions
│   ├── pages/
│   │   ├── index.astro    # Home page
│   │   ├── topics/
│   │   ├── formulas/
│   │   └── labs/
│   └── styles/
│       └── global.css
├── public/                # Static assets
└── designs/              # Design mockups
```

## Content Architecture

Three main collections defined in `src/content.config.ts`:

### Topics
- **Path:** `src/content/topics/*.md`
- **Fields:** title, symbol, icon, formula, order, category
- **Categories:** mechanics, thermodynamics, electricity, optics, general

### Formulas
- **Path:** `src/content/formulas/*.md`
- **Fields:** title, formula, variables, category, order

### Labs
- **Path:** `src/content/labs/*.md`
- **Fields:** title, description, difficulty, duration, materials, order

## Topic File Template

```markdown
---
title: "Densitatea"
symbol: "ρ"
icon: "science"
formula: "ρ = m / V"
order: 1
category: "mechanics"
---

## Definiție
[Definition content]

## Caracteristici cheie
[Key characteristics]

## Formula
[Formula explanation]

## Problemă rezolvată
[Solved problem]

## Curiozitate
[Fun fact]

## Verifică-ți cunoștințele
[Quiz question]
```

## Tech Stack

- **Astro 5** - Static site generator
- **Tailwind CSS 4** - Styling with custom theme
- **Marked** - Markdown parser
- **Material Symbols** - Icons
- **Lexend** - Font family

## Design System

### Colors
- Primary: `#257bf4` (blue)
- Background Light: `#f5f7f8`
- Background Dark: `#101722`

### Typography
- Font: Lexend (300, 400, 500, 600, 700)
- Icons: Material Symbols Outlined

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Routes

| URL | Description |
|-----|-------------|
| `/` | Home page with topics grid |
| `/topics/[topic]` | Individual topic page |
| `/formulas` | Formulas collection |
| `/labs` | Laboratory experiments |
| `/profile` | User profile |

## Features

- 📱 Mobile-first responsive design
- 🌙 Dark mode support
- 🔍 Search functionality
- 📚 Interactive topic pages
- 🧪 Laboratory experiments
- 📊 Formulas collection
- ✅ Quiz questions
- 💡 Fun facts

## Adding New Topics

1. Create a new markdown file in `src/content/topics/`
2. Follow the topic template format
3. Set appropriate frontmatter fields
4. The page will be automatically generated at `/topics/[filename]`

## Customization

- Colors: Edit `src/styles/global.css` theme variables
- Layout: Modify `src/layouts/TopicLayout.astro`
- Content structure: Update `src/content.config.ts`
