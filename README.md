# SnakeNest

A free snake game that runs in the browser, with four game modes and four speeds. There is no account, no install and no backend.

**Play it:** [snakenest.vercel.app](https://snakenest.vercel.app/)
**Source:** [github.com/shoaibmarif/snakenest](https://github.com/shoaibmarif/snakenest)

![SnakeNest preview](packages/web/public/og-snake-game.png)

## Sponsors

| Sponsor | What it offers |
| --- | --- |
| [ToolEnhancer](http://toolenhancer.com/) | Free online tools for images, video, audio and PDFs |
| [CalcDigit](https://calcdigit.com) | Free online calculators for finance, health and maths |

Both are shown above the game and in the site footer. The list is in [`sponsors.ts`](packages/web/src/config/sponsors.ts).

## Contents

- [Sponsors](#sponsors)
- [Game modes](#game-modes)
- [Controls](#controls)
- [Difficulty and scoring](#difficulty-and-scoring)
- [Other features](#other-features)
- [Run it locally](#run-it-locally)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Pages](#pages)
- [Deployment](#deployment)
- [Data and privacy](#data-and-privacy)
- [Contributing](#contributing)
- [Author](#author)

## Game modes

| Mode | Rules |
| --- | --- |
| [Classic](https://snakenest.vercel.app/modes/classic) | Hitting a wall or your own tail ends the game. |
| [Endless](https://snakenest.vercel.app/modes/endless) | Leave one edge and you come back on the opposite side. Only your tail can stop you. |
| [Time Challenge](https://snakenest.vercel.app/modes/time-challenge) | You start with 60 seconds. Eating adds 3 seconds to the clock. |
| [Obstacles](https://snakenest.vercel.app/modes/obstacles) | Classic rules, plus fixed blocks near each corner of the board. |

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move | Arrow keys or `W` `A` `S` `D` | Swipe on the board, or use the on-screen D-pad |
| Pause or resume | `Space` or `Esc` | Pause button |
| Start or restart | `Enter` | Start button |

## Difficulty and scoring

| Difficulty | Starting speed | Score multiplier |
| --- | --- | --- |
| Easy | 6 moves per second | 1x |
| Normal | 9 moves per second | 1.25x |
| Hard | 13 moves per second | 1.5x |
| Expert | 17 moves per second | 2x |

| Food | Base points | Stays on the board |
| --- | --- | --- |
| Apple | 10 | Until eaten |
| Golden fruit | 25 | 7 seconds |
| Purple gem | 50 | 5 seconds |

Points are the base value times the difficulty multiplier. You go up a level every 100 points, and each level shortens the time between moves by 2%, up to 20%.

The values live in [`constants.ts`](packages/core/src/game/constants.ts) and [`scoring.ts`](packages/core/src/game/scoring.ts).

## Other features

- Dark and light themes
- Sound effects generated with the Web Audio API, so there are no audio files to download
- High scores and lifetime statistics, saved in the browser
- Score sharing through the device's share menu, or copied to the clipboard

## Run it locally

You need [Node.js](https://nodejs.org/) 20.9 or newer, and npm.

```bash
git clone https://github.com/shoaibmarif/snakenest.git
cd snakenest
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). No environment variables are needed.

To check the production build:

```bash
npm run build:web
npx serve packages/web/out
```

The site is a static export, so `npm start` (`next start`) does not serve it. Use any static file server on `packages/web/out`.

## Scripts

Run these from the repository root.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server on port 3000 |
| `npm run build:web` | Builds the static site into `packages/web/out` |
| `npm test` | Runs the game engine tests with Vitest |

## Project structure

The repository uses npm workspaces. The game rules sit in `core`, which has no UI code, and the website in `web` draws them on a canvas.

```text
snakenest/
├── packages/
│   ├── core/
│   │   ├── src/
│   │   │   └── game/          # Engine, collision, food, scoring, modes
│   │   └── tests/             # Vitest tests
│   └── web/
│       ├── public/            # Favicon, share image, web manifest
│       └── src/
│           ├── app/           # Next.js routes, sitemap, robots
│           ├── components/    # Board, controls, header, footer, sponsor card
│           ├── config/        # Mode pages (registry.ts), sponsors (sponsors.ts)
│           ├── context/       # Shared game state
│           ├── hooks/         # Game loop, keyboard, swipe
│           ├── lib/           # SEO metadata and site URL
│           └── utils/         # Sound, storage, sharing
└── package.json
```

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Vitest.

## Pages

| Path | Content |
| --- | --- |
| `/` | The game |
| `/modes` and `/modes/[slug]` | All modes, and one playable page per mode |
| `/contact` | Contact email address |
| `/privacy-policy` | Privacy policy |
| `/terms` | Terms and conditions |
| `/sitemap.xml`, `/robots.txt` | Generated at build time |

Mode pages come from [`registry.ts`](packages/web/src/config/registry.ts). A new entry there also gets a page and a place in the sitemap. The game rules still have to be written.

## Deployment

The site is hosted on [Vercel](https://vercel.com/), which builds and publishes every push to `master`.

If you host a copy on another domain, search `packages/web/src` for `snakenest.vercel.app` and replace it. The address is used in the canonical links, the sitemap, the share text and the structured data. Also replace or remove the Google Analytics ID, the Tag Manager ID and the Search Console code in [`layout.tsx`](packages/web/src/app/layout.tsx).

## Data and privacy

Scores, statistics and settings are stored in your browser's local storage and are not sent to a server. The live site uses Google Tag Manager and Google Analytics to count visits. See the [privacy policy](https://snakenest.vercel.app/privacy-policy) for details.

## Contributing

Bug reports and ideas are welcome in the [issues](https://github.com/shoaibmarif/snakenest/issues). For a code change, fork the repository, run `npm test` and `npm run build:web`, then open a pull request against `master`.

For anything else, use the email address on the [contact page](https://snakenest.vercel.app/contact).

## Author

Shoaib M. Arif - [Source code](https://github.com/shoaibmarif/snakenest) - [LinkedIn](https://www.linkedin.com/in/shoaibmarif/)
