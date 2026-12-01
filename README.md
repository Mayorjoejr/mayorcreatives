# MayorCreatives

A portfolio for Mayowa Joseph’s independent product, website and mobile design studio. The repository includes a root index.html, static HTML for every public route and the Next.js source that produces the production export.

## Publish on Vercel

Import this GitHub repository into Vercel. Use the repository root and the checked-in vercel.json. It specifies the build command npm run build and output directory out. Use Node.js 22. The api/inquiry.js function handles configured email delivery.

For a custom domain, set SITE_URL to its HTTPS origin and rebuild to update canonical tags, sharing images and sitemap.xml. On Vercel the build can also use VERCEL_PROJECT_PRODUCTION_URL. Without an origin, the local preview omits the canonical and sitemap.

## Project enquiries

The destination is mayoremails@gmail.com. Visitors can prepare a brief and send it with their own email application immediately. For automatic server-side delivery, configure RESEND_API_KEY and INQUIRY_FROM with a sender verified by your Resend account. INQUIRY_TO is optional. See .env.example. The browser shows delivery confirmation only after provider acceptance. The form includes a hidden spam trap, server validation, an idempotency key and a draft fallback. Local interaction events are dispatched as studio:* events. External analytics are optional and currently disabled.

## Develop and maintain

Run npm ci, npm run generate and npm run dev to preview the static files. Run npm run build for the Next.js production export. The root index.html and generated route directories can also be served from any static web server at its domain root.

Edit content/projects.json to change project narratives, gallery order and niche labels. Add optimized assets to public/media. Edit src/content.mjs for services, FAQs and process steps, src/site.mjs for templates and public/studio.css and public/studio.js for presentation and interactions. Regenerate HTML after editing. Review docs/asset-manifest.json and docs/audit.md before changing a project attribution or publishing a performance claim.
