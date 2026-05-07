# IAP Finder 🎯

> Stop chasing affiliates. Start finding the people your customers already trust.

A guided web app that helps brand owners, affiliate managers, and growth folks identify their **Ideal Affiliate Partner (IAP)**. That's the creators, communities, and consultants their Ideal Customer Profile (ICP) already follows, reads, and listens to.

Built on the IAP framework from [*"Don't You Want Me?" Why Your ICP Isn't Ignoring You… They Just Don't Know You Yet*](https://danay.net/dont-you-want-me-why-your-icp-isnt-ignoring-you-they-just-dont-know-you-yet/) by Danay.

---

## The Problem

Your ideal customer probably *does* want what you're selling. They just don't know you yet. They don't trust you yet. And in most cases, they haven't even heard of you.

Most affiliate strategy tells you to "recruit more affiliates." That's a grind.

The IAP framework flips it. Instead of building trust from scratch, you partner with the people who already have it.

## What This App Does

IAP Finder walks you through a guided 3-stage flow:

1. **ICP Intake.** Capture who your ideal customer is and where they hang out
2. **8 IAP Diagnostic Questions.** The heart of the framework, surfacing where trust already lives
3. **Generated Outputs:**
   - 📄 **IAP Profile.** A one-pager describing your ideal partner archetype
   - 🔍 **Research Action Plan.** Exactly where to look and what to map
   - 🤝 **Partnership Pitch Framework.** What to offer beyond a commission so you stop sounding like every other affiliate program

All outputs are downloadable as Markdown.

## ICP vs. IAP

| ICP | IAP |
|-----|-----|
| Your target customer | Your customer's trusted source |
| You're trying to reach them | They already have them |
| You build trust over time | Trust is already established |
| Conversion happens here | Decision starts here |
| Found through data and research | Found through relationship mapping |
| Success = conversion rate | Success = quality of referred leads |

Your ICP tells you *who* matters. Your IAP determines whether you ever get a shot.

## Tech Stack

- **React 18** plus **Vite** for fast dev experience
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **No backend (yet).** Fully client-side, deployable to GitHub Pages or Vercel
- **Architected for AI.** The profile-generation logic lives in `src/lib/generator.ts` as a clean, swappable module. Drop in a Claude API call when you're ready.

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Then open `http://localhost:5173`.

## Project Structure

```
iap-finder/
├── src/
│   ├── components/         # React components for each flow stage
│   │   ├── Landing.tsx
│   │   ├── ICPIntake.tsx
│   │   ├── IAPQuestions.tsx
│   │   ├── Results.tsx
│   │   └── ui/             # Reusable UI primitives
│   ├── data/
│   │   └── questions.ts    # The 8 IAP diagnostic questions
│   ├── lib/
│   │   ├── generator.ts    # Profile/plan/pitch generation logic
│   │   ├── storage.ts      # localStorage helpers for in-progress sessions
│   │   └── export.ts       # Markdown export utilities
│   ├── styles/
│   │   └── index.css       # Tailwind plus custom styles
│   ├── types.ts            # Shared TypeScript types
│   ├── App.tsx             # Main app plus flow state machine
│   └── main.tsx            # Entry point
├── public/                 # Static assets
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Roadmap

- [x] MVP: rules-based generator with the 8-question flow
- [ ] Claude API integration for personalized IAP suggestions based on niche
- [ ] PDF export (in addition to Markdown)
- [ ] Saved sessions (localStorage to optional cloud sync)
- [ ] Shareable IAP profile links
- [ ] Browser extension: tag potential IAPs while browsing LinkedIn, Substack, or YouTube

## Credits

Framework, voice, and all the chancla energy: **[Danay](https://danay.net)**

## License

MIT
