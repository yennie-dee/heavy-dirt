# Heavy Dirt Work - Land Clearing & Excavation Services

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/yennie-dee/glenn-s-iron-earth-heavy-machinery-services)

A high-impact, brutalist portfolio website for heavy machinery and land clearing services. Featuring bold typography, raw aesthetics, and a lead-generation contact flow.

## Overview

Heavy Dirt Work showcases professional heavy machinery services including land clearing, stump grinding, culvert installation, excavation, grading, demolition, site prep, and trenching. This visually striking site uses a brutalist design philosophy with high-contrast colors (Safety Orange #FF4500, Stark Black #000000, Concrete White #F0F0F0), massive typography, and aggressive interactions to reflect the raw power of the work.

Key pages:
- **Home/Landing**: Massive hero with value proposition and services marquee.
- **Services**: Industrial manifest of capabilities.
- **The Work (Portfolio)**: Raw grid of before/after case studies.
- **Contact/Hire**: High-impact quote request form.

## Features

- **Brutalist Design**: Hard shadows, thick borders, no rounded corners, asymmetrical layouts.
- **Interactive Elements**: Snap transitions, color inversions, grayscale-to-color image hovers (powered by Framer Motion).
- **Responsive Layout**: Mobile-first with clamped typography and adaptive grids.
- **Contact Form**: Validated quote requests with mock submission and success feedback (react-hook-form + Zod).
- **Navigation**: Sticky oversized header with uppercase links.
- **Performance**: Optimized client-side SPA with smooth 60fps animations.
- **Accessibility**: High contrast, keyboard focus, screen reader friendly.

## Tech Stack

- **Frontend**: React 18, React Router DOM
- **Styling**: Tailwind CSS 3, shadcn/ui components
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: react-hook-form, Zod, @hookform/resolvers
- **Utilities**: clsx, tailwind-merge
- **Deployment**: Cloudflare Pages/Workers, Vite
- **State/Data**: Client-side only (static portfolio)

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) (package manager)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (for Cloudflare deployment)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd heavy-dirt
   ```

2. Install dependencies:
   ```
   bun install
   ```

### Development

1. Start the development server:
   ```
   bun dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or your configured port).

2. Build for production:
   ```
   bun run build
   ```

## Usage

- **Navigation**: Use the sticky header to jump between Home, Services, The Work, and Contact.
- **Portfolio**: Hover images for color reveal and project details.
- **Contact Form**: Fill out the quote request; submission shows success toast (simulates API send).
- **Customization**: Update services/portfolio data in source components; add real API endpoints in `worker/userRoutes.ts`.

Example contact form submission flow:
1. Navigate to `/contact`.
2. Enter details (name, project description, etc.).
3. Submit → Validation + mock async response + success message.

## Deployment

Deploy to Cloudflare Pages project "heavy-dirt" with one command:

```
bun run deploy
```

This builds the app, backs up the clean main commit to yennie-dee/heavy-dirt, verifies the GitHub revision and deploys to the Cloudflare Pages project "heavy-dirt" using `wrangler pages deploy`.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/yennie-dee/glenn-s-iron-earth-heavy-machinery-services)

**Manual Deployment Steps**:
1. Login to Wrangler: `wrangler login`
2. Build the app: `bun run build`
3. Deploy to Pages: `bun run deploy`
4. Assets are served via Cloudflare Pages with SPA routing.

## Project Structure

```
src/
├── components/     # UI components (shadcn/ui + custom)
├── hooks/          # Custom React hooks
├── lib/            # Utilities (cn, error reporting)
├── pages/          # Route components (HomePage.tsx, etc.)
└── main.tsx        # App entry + Router
worker/             # API routes (Hono)
```

## Contributing

1. Fork the repo.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## License

MIT License. See [LICENSE](LICENSE) for details.

## Support

Built with ❤️ for Heavy Dirt Work. For issues, open a GitHub issue.

---

⭐ **Star this repo if it helps!** 🚜