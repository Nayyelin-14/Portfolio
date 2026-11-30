import type { ProjectDetail } from "@/types/data";

export const logsManager: ProjectDetail = {
  slug: "logs-manager",
  title: "Logs Manager – Mini SIEM",
  summary:
    "Logs Manager – Mini SIEM: a complete log management appliance with multi-source ingestion, normalization, search, dashboard, alerting, and 7-day retention. Ingests from syslog (UDP/TCP 514), HTTP POST /ingest, file batch uploads, and a bruteforce simulator; normalizes 7 source types into a common schema stored in PostgreSQL JSONB + GIN; serves search, dashboard KPIs, alerting with dedupe + notifications, and admin/viewer RBAC with server-side tenant isolation. 49/49 backend tests passing. Deployed as Docker Appliance and SaaS (Vercel frontend + Render backend + Neon + Upstash).",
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
    title: "Complete log management appliance with multi-source ingestion and alerting",
    steps: [
      {
        number: "01",
        title: "Multi-source ingestion",
        description:
          "Syslog UDP/TCP on port 514, HTTP POST /ingest, file batch uploads, and a bruteforce simulator. All events pass through source-specific parsers before validation and insert.",
      },
      {
        number: "02",
        title: "Common schema normalization",
        description:
          "7 source types normalized into a common schema stored in PostgreSQL JSONB + GIN with deterministic SHA256 deduplication IDs.",
      },
      {
        number: "03",
        title: "Search, dashboard, and alerting",
        description:
          "FastAPI search endpoint with filters, dashboard KPIs and charts, alert rules with idempotent dedupe and cooldown windows.",
      },
      {
        number: "04",
        title: "RBAC and tenant isolation",
        description:
          "Admin views all tenants; Viewer forced to their own tenant on every query. Verified row-level isolation.",
      },
      {
        number: "05",
        title: "Retention and operations",
        description:
          "7-day retention with deletion-based purge run hourly. 49/49 backend tests passing.",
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
          "FastAPI serves tenant-scoped, parameterized SQL queries with cursor pagination and filters. Stats endpoint serves dashboard KPIs, top lists, and timeline buckets.",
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
          "HttpOnly cookies with CSRF double-submit protection. Login/logout verified end-to-end.",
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
      "49/49 backend tests passing",
    ],
  },
};
