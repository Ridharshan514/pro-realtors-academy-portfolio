# Architecture rules

- Route metadata is owned by react-helmet-async; static fallback meta tags carry data-rh so route changes replace them rather than duplicating them.
- Use the shared SEO policy for the primary origin, titles and indexing directives; missing and hidden registration pages must not be indexed.
- Keep the sitemap as the existing static public XML; synchronize canonical public routes and articles without deriving lastmod from builds or the current date.
- Resolve blog images through the shared image module so visible images and structured data agree while preserving podcast thumbnails.
- Use vite-imagetools for bundled photo conversions; retain original course-gallery photos for lightboxes and optimized thumbnails for grids.
- Load page modules with React.lazy and Suspense to avoid downloading unrelated pages on initial navigation.
- Preserve all webinar submission handlers, field identifiers, webhook calls, payment destinations and seat-counter behavior during SEO work.