import type { ProjectDetail } from "@/types/data";

export const shareplate: ProjectDetail = {
  slug: "shareplate",
  title: "SharePlate – Surplus Food Rescue Platform",
  summary:
    "SharePlate coordinates surplus-food recovery between donors, community kitchens, volunteers and coordinators in Bangkok. It connects surplus food from restaurants, bakeries and food businesses with community kitchens and organizations that can use it, with volunteers handling collection and delivery.",
  status: "completed",
  privacy: "open-source",
  technologies: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "Laravel 13",
    "PHP 8.5",
    "PostgreSQL (Neon)",
    "MapLibre GL JS",
    "Geoapify",
    "TanStack Query",
    "Zustand",
    "React Hook Form",
    "Zod",
  ],
  figmaUrl:
    "https://www.figma.com/proto/72NV4NqCDz2gWWPHAVKlX8/Untitled?node-id=2002-917&t=2xUncHan9W1m4VEp-0&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2002%3A917&show-proto-sidebar=1",
  screenshots: [],
  overview: {
    title: "Full donation lifecycle, from post to handoff.",
    steps: [
      {
        number: "01",
        title: "Post surplus food",
        description:
          "Donor organizations draft and publish surplus food donations with quantity, date labels, allergens, and pickup windows.",
      },
      {
        number: "02",
        title: "Coordinator proposes recipient",
        description:
          "Coordinators review ranked recipient candidates with reasons and send match proposals to eligible organizations.",
      },
      {
        number: "03",
        title: "Volunteer picks up and delivers",
        description:
          "Volunteers accept offers, record pickup and delivery evidence with photos, quantity, and temperature readings.",
      },
      {
        number: "04",
        title: "Recipient confirms receipt",
        description:
          "Recipients confirm received quantity and condition, sealing the handoff record with a content hash.",
      },
    ],
  },
  architecture: {
    description:
      "Laravel 13 modular monolith owns the operational API and authorization. Next.js renders the browser experience with cookie-based Sanctum sessions and CSRF protection. MapLibre GL JS with Geoapify provides interactive maps and bilingual address search. TanStack Query manages server state with per-mount cache isolation.",
    steps: [
      {
        number: "01",
        title: "Laravel API layer",
        description:
          "REST API at /api/v1 with Sanctum session auth, role-based policies, and row-locked workflow transitions for concurrency safety.",
      },
      {
        number: "02",
        title: "Next.js frontend",
        description:
          "App Router with React Server Components, TanStack Query for server state, Zustand for client UI state, React Hook Form + Zod for validation.",
      },
      {
        number: "03",
        title: "Interactive maps",
        description:
          "MapLibre GL JS lazy-loaded maps with Geoapify address autocomplete, reverse geocoding, and road routing for volunteer route previews.",
      },
    ],
  },
  engineeringFocus: {
    title: "What I focused on.",
    items: [
      "Cookie-based Sanctum sessions with CSRF protection — no localStorage tokens or JWT",
      "Role-aware protected routes with redirect logic for unauthenticated, unresolved, and unauthorized users",
      "Per-mount QueryClient to prevent private data leakage between users or sessions",
      "MapLibre CSS loaded via link tag to bypass Tailwind CSS loader mangling in Turbopack",
      "Bilingual Thai/English UI across all screens with centralized translation",
      "Automatic refetching of donation, dashboard, and membership queries after successful mutations",
    ],
  },
};
