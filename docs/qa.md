# Release checks

The Next.js production build passed. A static link scan checked every exported HTML page for local links, media and script references and found zero missing paths.

Automated Chromium checks used the actual exported pages and assets. The homepage, work archive, Mornride case study and contact form fit widths of 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels without horizontal page overflow. Mobile navigation, combined industry and service filters, gallery enlargement and Escape dismissal, the conceptual comparison, interactive design boards, service preselection, guided project brief and prepared email fallback passed. No page JavaScript errors were captured. The homepage was also inspected in the interactive preview.

The enquiry handler rejected unsupported methods, honeypot submissions and invalid data, and returned its documented fallback status when delivery credentials were absent. Live email delivery, production-domain settings, Lighthouse scores and real-user performance measurements remain unverified.
