# Security Policy

## Portfolio Sanitization Notice

This repository is a **sanitized public portfolio showcase** derived from the production website for Pro Realtors Academy. To protect live business operations, customer privacy, and infrastructure:

- No production credentials, API keys, webhook URLs, or database connection strings are included.
- Production serverless functions, SQL migrations, and platform workspace files are intentionally excluded.
- Webinar registration and seat-counter interactions run against a local in-browser mock adapter (`src/integrations/supabase/client.ts`) rather than the live backend.
- Proprietary academy photos, videos, private WhatsApp group invite links, live PayHere checkout links, and production analytics IDs have been replaced with placeholders.

## Reporting a Vulnerability

If you discover a security issue in this repository or on the live website:

1. **Do not** disclose credentials, private endpoints, or reproducible exploits in public GitHub issues or pull requests.
2. **Do not** run automated scanners, submit test registrations, or attempt to mutate live data on the production website without explicit authorization.
3. Report the finding privately to the repository owner with a brief description of the affected component, potential impact, and minimal reproduction steps.

## Handling Secrets

- Never commit `.env` or `.env.local` files containing real credentials.
- Environment variables prefixed with `VITE_` are embedded into the client bundle at build time and must only hold non-sensitive configuration.
- Server-only secrets (such as webhook URLs or database credentials) must be stored exclusively in the hosting provider's secret manager.
