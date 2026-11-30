import type { ProjectDetail } from "@/types/data";

export const logsManager: ProjectDetail = {
  slug: "logs-manager",
  title: "Logs Manager – Mini SIEM",
  summary:
    "Logs Manager – Mini SIEM: a log management appliance that solves fragmented log visibility by centralizing syslog, HTTP, and file-upload events into one searchable store with alerting and tenant-isolated RBAC. Multi-source ingestion normalizes 7 source types into a common schema in PostgreSQL JSONB + GIN, with dashboard KPIs, idempotent alert rules, and 7-day retention. Deployed as a Docker Compose appliance and as SaaS (Vercel + Render + Neon + Upstash).",
  status: "completed",
  privacy: "open-source",
  technologies: [
    "FastAPI",
    "React 19",
    "TypeScript",
    "PostgreSQL 16",
    "JSONB + GIN indexes",
    "Redis",
    "Docker Compose",
    "Caddy",
    "Neon",
    "Upstash",
  ],
  liveUrl: "https://logs-manager.vercel.app",
  githubUrl: "https://github.com/Nayyelin-14/Logs-Manager",
  screenshots: [],
  overview: {
    title: "Centralized log management with alerting and tenant isolation",
    steps: [
      {
        number: "01",
        title: "Multi-source ingestion",
        description:
          "Syslog UDP/TCP on port 514, HTTP POST /ingest, and file batch uploads. Events pass through source-specific parsers before validation and insert.",
      },
      {
        number: "02",
        title: "Common schema normalization",
        description:
          "7 source types normalized into one schema stored in PostgreSQL JSONB + GIN with deterministic SHA256 deduplication IDs.",
      },
      {
        number: "03",
        title: "Search, dashboard, and alerting",
        description:
          "Filtered search with cursor pagination, dashboard KPIs and charts, and idempotent alert rules with cooldown windows.",
      },
      {
        number: "04",
        title: "RBAC and tenant isolation",
        description:
          "Admin views all tenants; Viewer is restricted to their own tenant on every query.",
      },
      {
        number: "05",
        title: "Retention and operations",
        description:
          "7-day retention with a deletion-based purge run hourly by a background worker.",
      },
    ],
  },
  architecture: {
    description:
      "Single-node appliance deployable via Docker Compose or as SaaS on Render + Vercel + Neon + Upstash. Caddy serves the React SPA and reverse-proxies the FastAPI backend. PostgreSQL stores events with JSONB raw column and GIN indexes. Redis is used for rate limiting and cache invalidation.",
    steps: [
      {
        number: "01",
        title: "Ingest pipeline",
        description:
          "Syslog listener and FastAPI HTTP API parse and normalize events via source-specific parsers, then validate before inserting into PostgreSQL with deterministic SHA256 deduplication IDs.",
      },
      {
        number: "02",
        title: "Search and stats API",
        description:
          "FastAPI serves tenant-scoped SQL queries with cursor pagination and filters. Stats endpoint serves dashboard KPIs, top lists, and timeline buckets.",
      },
      {
        number: "03",
        title: "Alert worker and retention",
        description:
          "A background worker evaluates alert rules every 30 seconds, creating idempotent alerts with dedupe keys and cooldowns. A retention job purges events older than 7 days.",
      },
      {
        number: "04",
        title: "Authentication and sessions",
        description:
          "HttpOnly cookies with CSRF double-submit protection.",
      },
    ],
  },
  engineeringFocus: {
    title: "Tenant isolation, deterministic dedupe, and retention",
    items: [
      "Server-side tenant isolation: VIEWER forced to user.tenant; ADMIN can opt into cross-tenant views",
      "Deterministic SHA256 event IDs for idempotent inserts and deduplication",
      "Alert dedupe keys with cooldown windows to prevent notification storms",
      "Deletion-based retention: DELETE FROM events WHERE ingested_at < cutoff, run hourly",
      "HttpOnly cookies + CSRF double-submit for secure session management",
    ],
  },
};
