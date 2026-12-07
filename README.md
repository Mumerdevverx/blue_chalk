# Blue Chalk

Blue Chalk is a responsive React website for the Blue Chalk production studio. It combines cinematic landing-page media, project portfolios, studio information, awards, news, contact details, newsletter signup, and location maps.

## Tech stack

- React 19
- React Router 7
- Vite 8
- Tailwind CSS 4
- Mapbox GL and react-map-gl
- React Icons
- Oxlint

## Features

- Video-led home page with dynamic media and selected work
- Studio and team information
- Filterable work portfolio with category, project detail, and slug-based routes
- News and article listing with paginated results
- Awards pages with project associations
- Contact details, newsletter signup, public email lookup, and interactive maps
- Responsive navigation, page transitions, loading states, and reduced-motion support

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/aboutpartner` | Partners |
| `/work` | Work portfolio |
| `/work/:slug` | Work detail |
| `/news` | News |
| `/news/:slug` | News detail |
| `/awardpage`, `/awardpage/:slug` | Awards |
| `/awards`, `/awards/:slug` | Awards aliases |
| `/contact` | Contact |
| `/privacy-policy` | Privacy policy |
| `/terms-of-use` | Terms of use |

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- A running Blue Chalk API
- A Mapbox public access token for the contact-page maps

### Installation

```bash
npm install
cp .env.example .env
```

Set the environment variables in `.env`:

```dotenv
VITE_API_URL=http://localhost:5000
VITE_MAPBOX_ACCESS_TOKEN=your_mapbox_public_token
```

`VITE_API_URL` is the origin of the backend API. It defaults to `http://localhost:5000` when it is not set.

Start the local development server:

```bash
npm run dev
```

Vite will print the local URL, typically `http://localhost:5173`.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_URL` | Yes | Backend origin, for example `http://localhost:5000` or a deployed API URL |
| `VITE_MAPBOX_ACCESS_TOKEN` | For maps | Public Mapbox token used by the Contact page |

Vite environment variables are included in client-side code. Only use public or client-safe values.

## API integration

The frontend reads data from the backend configured by `VITE_API_URL`. The main endpoints used by the application are:

| Endpoint | Method | Used for |
| --- | --- | --- |
| `/api/home` | `GET` | Home page media |
| `/api/work` | `GET` | Portfolio project list |
| `/api/work/featured` | `GET` | Featured projects |
| `/api/work/slug/:slug` | `GET` | Project details |
| `/api/about` | `GET` | About page content |
| `/api/gallery` | `GET` | About gallery |
| `/api/clients` | `GET` | Partner and client logos |
| `/api/team` | `GET` | Team profiles |
| `/api/awards` | `GET` | Awards |
| `/api/awards/slug/:slug` | `GET` | Award details |
| `/api/news?page=&limit=&summary=` | `GET` | News and blog listings |
| `/api/news/slug/:slug` | `GET` | News detail |
| `/api/contact` | `GET` | Contact locations and details |
| `/api/contact/newsletter` | `POST` | Newsletter subscription requests |
| `/api/email/public-recipient` | `GET` | Public contact email |
| `/api/footer` | `GET` | Footer content |

The backend is not included in this repository. The frontend can still start without it, but API-backed content will not load until the backend and `VITE_API_URL` are configured.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Project structure

```text
src/
├── assets/                 # Images and static media
├── components/
│   ├── landingpage/        # Home page
│   ├── layout/             # Navbar, footer, and page layout
│   ├── pages/              # About, contact, news, awards, and policies
│   ├── work/               # Portfolio and project detail
│   ├── Allroutes.jsx       # Application routes and transitions
│   ├── PageLoader.jsx      # Initial page loading state
│   └── common/             # Shared UI components
├── config/
│   └── api.js              # API base URL and image URL helpers
├── utils/
│   └── workSlug.js         # Work slug utilities
├── App.jsx
├── App.css
├── index.css
└── main.jsx
public/                     # Public fonts, videos, and icons
vercel.json                 # SPA fallback configuration
```

## Production build

```bash
npm run build
npm run preview
```

For Vercel deployment, set `VITE_API_URL` and `VITE_MAPBOX_ACCESS_TOKEN` in the project environment settings. The included `vercel.json` rewrites all routes to `index.html` so React Router can handle direct navigation and refreshes.
