import type { ProjectDetail } from "@/types/data";

export const logsManager: ProjectDetail = {
  slug: "logs-manager",
  title: "Logs Manager – Mini SIEM",
  summary:
    "A complete log management appliance (Mini SIEM) with multi-source ingestion, normalization, search, dashboard, alerting, and 7-day retention. Ingests from syslog (UDP/TCP 514), HTTP POST /ingest, file batch uploads, and a bruteforce simulator; normalizes 7 source types into a common schema stored in PostgreSQL JSONB + GIN; and serves search, dashboard (Top IP/User/Event Type, timeline), alerting with dedupe + webhook/email notification, and admin/viewer RBAC with server-side tenant isolation. 49/49 backend tests passing. Deployed as Docker Appliance and SaaS (Vercel frontend + Render backend + Neon + Upstash).",
  status: "completed",
  privacy: "open-source",
  technologies: [
    "FastAPI",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "PostgreSQL 16",
    "JSONB + GIN indexes",
    "Redis",
    "Docker Compose",
    "syslog UDP/TCP",
    "Caddy",
    "asyncpg",
    "Alembic",
    "slowapi",
    "Neon",
    "Upstash",
    "Resend / Gmail",
  ],
  liveUrl: "https://logs-manager.vercel.app",
  githubUrl: "https://github.com/Nayyelin-14/Logs-Manager",
  screenshots: [
    "/PJimg/logs-manager/01-login-page.png",
    "/PJimg/logs-manager/02-dashboard.png",
    "/PJimg/logs-manager/03-logs-page.png",
    "/PJimg/logs-manager/04-alerts-page.png",
    "/PJimg/logs-manager/05-rules-page.png",
  ],
  overview: {
    title: "Complete log management appliance with multi-source ingestion and alerting",
    steps: [
      {
        number: "01",
        title: "Multi-source ingestion",
        description:
          "Syslog UDP/TCP on port 514, HTTP POST /ingest, file batch upload (JSON/NDJSON/CSV/CloudTrail), and a bruteforce simulator for demo traffic. All events pass through 7 source-specific parsers before validation and insert.",
      },
      {
        number: "02",
        title: "Common schema normalization",
        description:
          "7 source types (firewall, network, api, crowdstrike, aws, m365, ad) normalized into a common schema with @timestamp, tenant, source, severity 0-10, action, raw, _tags stored in PostgreSQL JSONB + GIN with deterministic SHA256 deduplication IDs.",
      },
      {
        number: "03",
        title: "Search, dashboard, and alerting",
        description:
          "FastAPI search endpoint with filters (tenant, source, severity, IP, user, time range), dashboard KPIs and charts, alert rules with idempotent deduplication, cooldown windows, and webhook/email notifications.",
      },
      {
        number: "04",
        title: "RBAC and tenant isolation",
        description:
          "Admin can view all tenants; Viewer is forced to their own tenant on every query. Verified row-level isolation: admin sees all events, viewerA sees demoa-only, viewerB sees demob-only.",
      },
      {
        number: "05",
        title: "Retention and operations",
        description:
          "7-day retention with deletion-based purge run hourly by a background worker. 49/49 backend unit tests passing, Postman collection, sample logs, sender scripts, and full documentation included.",
      },
    ],
  },
  architecture: {
    description:
      "Single-node appliance deployable via Docker Compose or as SaaS on Render + Vercel + Neon + Upstash. Caddy serves the React SPA and reverse-proxies the FastAPI backend. PostgreSQL stores events with JSONB raw column and GIN indexes for full-text search. Redis is used for rate limiting and cache invalidation.",
    steps: [
      {
        number: "01",
        title: "Ingest pipeline",
        description:
          "Syslog listener (UDP/TCP 514) and FastAPI HTTP API parse and normalize events via 7 source-specific parsers, then validate through Pydantic NormalizedEvent before inserting into PostgreSQL with deterministic SHA256 deduplication IDs.",
      },
      {
        number: "02",
        title: "Search and stats API",
        description:
          "FastAPI serves GET /api/events with tenant-scoped, parameterized SQL queries, cursor pagination, and filters for tenant/source/event_type/severity/IP/user/date. GET /api/stats/* serves dashboard KPIs, top lists, and timeline buckets.",
      },
      {
        number: "03",
        title: "Alert worker and retention",
        description:
          "A background worker evaluates alert rules every 30 seconds using GROUP BY ... HAVING queries, creating idempotent alerts with dedupe keys and cooldowns. A separate retention job purges events older than 7 days based on ingested_at.",
      },
      {
        number: "04",
        title: "Authentication and sessions",
        description:
          "HttpOnly, SameSite=Lax cookies (accessToken, refreshToken, XSRF-TOKEN) with CSRF double-submit protection. Login/logout verified end-to-end via browser. Session invalidation clears all cookies.",
      },
    ],
  },
  engineeringFocus: {
    title: "Tenant isolation, deterministic dedupe, and retention",
    items: [
      "Server-side tenant isolation: VIEWER role forced to user.tenant on every query; ADMIN can opt into cross-tenant views",
      "Deterministic SHA256 event IDs for idempotent inserts and deduplication",
      "Alert dedupe keys (rule_id:tenant:group_value) with cooldown windows to prevent notification storms",
      "Deletion-based retention: DELETE FROM events WHERE ingested_at < cutoff, run hourly by the worker",
      "HttpOnly cookies + CSRF double-submit for secure session management",
      "49/49 backend tests passing; alert email template redesigned with severity badges and investigation URLs",
    ],
  },
};
