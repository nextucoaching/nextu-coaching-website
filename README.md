# Next U Coaching — Official Website

Static, high-converting, responsive website for **Next U Coaching** (Munshipulia, Lucknow, Uttar Pradesh).
Built with clean semantic HTML5, modern CSS3, and vanilla JavaScript—ready to host directly on Netlify, Vercel, GitHub Pages, or any standard web server without a build step.

## Files
- `index.html` — Complete multi-section landing page with real institute details and clearly marked `<!-- TODO: Replace with client data -->` placeholders.
- `css/styles.css` — Responsive design system (deep navy, trust blue, academic gold, mobile sticky action bar).
- `js/main.js` — Course & batch filters, course-aware batch selection hints, modal pre-filling, phone validation, and WhatsApp lead generation.

## Client Data Checklist (`TODO` Placeholders to Update)
Search for `TODO:` across `index.html` and `js/main.js` to swap in verified client assets:

1. **Brand Logo:** Replace the inline SVG placeholder logo in the navbar and footer of `index.html`.
2. **Exact Campus Address & Google Map:** Update the placeholder address in `#contact` (`Munshipulia, Indira Nagar, Lucknow`) and replace `.map-placeholder__frame` with the client's Google Maps `<iframe>` embed.
3. **Director's Message (`#director`):** Replace the placeholder portrait SVG, `[Director Name Placeholder]`, and leadership note if customized.
4. **Faculty Team (`#faculty`):** Replace the 4 placeholder faculty portraits, `[Faculty Name 1–4]`, qualifications, and subjects taught.
5. **Infrastructure Gallery (`#infrastructure`):** Replace the 4 SVG placeholder cards (*Building Exterior*, *Smart Classrooms*, *Doubt Counters*, *Study Library*) with real campus photographs.
6. **Top Results & Scholarship Test (`#results`):** Replace the 4 dummy topper cards and update the scholarship test details/dates.
7. **Social Media Links:** Replace `href="#"` on the Instagram and Facebook links in the top utility bar and footer of `index.html` (and optionally remove the placeholder alert handler in `js/main.js`).
8. **Optional Backend/CRM Webhook:** Set `leadWebhookUrl` in `js/main.js` if you want the callback button to also post leads to Google Sheets or a CRM.
