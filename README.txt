TOOLNEST - BEGINNER DEPLOYMENT GUIDE
====================================
1. Extract this ZIP on your computer.
2. Create a GitHub account and a new repository named toolnest.
3. Upload the CONTENTS of this folder to the repository root. index.html must be at top level.
4. Sign in to Cloudflare Dashboard: https://dash.cloudflare.com/
5. Open Workers & Pages -> Create application -> Pages -> Connect to Git.
6. Connect GitHub and choose your toolnest repository.
7. Choose Framework preset: None. Leave build command blank. Set output directory to / (repository root, if prompted).
8. Save and deploy. Cloudflare gives you a free *.pages.dev address.
9. Replace YOUR-DOMAIN.example in index.html (canonical URL), robots.txt and sitemap.xml with your actual pages.dev address; commit changes.
10. Replace the Contact page placeholder with a monitored email address.
11. Test all 12 tools with sample files on desktop and mobile.
12. Set up Google Search Console, verify the site and submit /sitemap.xml.
13. Apply for AdSense only after the site is complete and complies with publisher policies.

INCLUDED FILES
index.html, styles.css, app.js, about.html, privacy.html, terms.html, contact.html,
robots.txt, sitemap.xml, assets/favicon.svg.

TOOL NOTES
- Compress PDF re-saves a PDF using object streams; it does not guarantee a smaller file.
- Merge PDF merges multiple PDFs in selection order.
- JPG to PDF accepts JPG and PNG.
- PDF to JPG creates a ZIP of JPG pages (requires JSZip CDN).
- Split PDF accepts page expressions like 1-3,5.
- Rotate PDF rotates every page.
- Image tools use browser Canvas.
- Resize Image to KB searches for a JPEG quality near the requested size; exact size is not guaranteed.
- PDF libraries and Google Fonts load from third-party CDNs, so internet access is needed.
- The file processing operations are client-side; do not claim the whole site is offline.
- Privacy/terms text is a starter template and should be reviewed for your actual operation.
