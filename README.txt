TOOLNEST WEBSITE - UPDATED SEO VERSION

WHAT IS INCLUDED
- Homepage with 27 tool cards across PDF, image and everyday utility categories.
- 27 individual tool pages under /tools/ (12 existing URLs preserved; 15 new URLs added).
- Existing PDF and image processing tools and styling.
- About, Privacy, Terms and Contact pages.
- Updated sitemap.xml with 32 URLs (homepage, 4 information pages and 27 tool pages); robots.txt retained.
- Tool pages include instructions, FAQs and related-tool links.

IMPORTANT BEFORE PUBLISHING
1. The canonical URLs and sitemap currently use your live address: https://toolnest.muradazmat.workers.dev
2. If you later connect a custom domain, replace that address in every canonical/og:url tag, sitemap.xml and robots.txt.
3. Open contact.html and add a real monitored email address.
4. Review Privacy and Terms against the services you actually use.
5. Do not claim that files are processed locally if you later add a server-upload feature.

PUBLISH ON CLOUDFLARE (BEGINNER STEPS)
1. Download and unzip this package on your computer.
2. Open the GitHub repository you connected to Cloudflare Pages/Workers.
3. Upload the updated files and folders, keeping the folder structure exactly as it is.
4. Commit/save the changes. Cloudflare should start a new deployment automatically if Git integration is configured.
5. Open the live site and check the homepage plus all 27 tool URLs.
6. Test each tool with a small sample file and then a larger file.

SEO CHECKS AFTER DEPLOYMENT
- Visit https://toolnest.muradazmat.workers.dev/sitemap.xml and confirm it opens.
- Visit https://toolnest.muradazmat.workers.dev/robots.txt and confirm it opens.
- Add the site to Google Search Console and submit sitemap.xml.
- Allow Google to recrawl the updated sitemap naturally. Do not repeatedly request indexing; indexing is controlled by Google and is not guaranteed.
- Indexing is controlled by Google and is not guaranteed.

TOOL LIMITATIONS TO DISCLOSE
- Compress PDF currently re-saves the PDF; it does not recompress embedded images and cannot guarantee a smaller output.
- Resize Image to KB adjusts JPG quality only; it does not automatically reduce image dimensions. Exact target size is not guaranteed.
- Image Cropper uses pixel coordinates measured from the top-left of the source image.
- PDF-to-JPG downloads a ZIP archive containing each page as a JPG.

TESTING NOTE
The package has been updated structurally, but every browser, device, file type and file size combination has not been exhaustively tested. Test before promoting the tools publicly.


NEW TOOL NOTES
- Add Page Numbers, Watermark PDF, Extract PDF Pages and Delete PDF Pages use pdf-lib in the browser.
- PDF to Text extracts selectable text. It does not perform OCR on scanned pages.
- OCR PDF uses Tesseract.js from a CDN and currently recognizes English. OCR can be slow for large PDFs.
- JPG/PNG to WebP, Favicon Generator and Image Watermark use browser canvas.
- HEIC to JPG uses heic2any from a CDN; browser/device support and file variants may affect conversion.
- Word Counter reports words, characters, sentences and paragraphs after pressing Process file.
- QR Code Generator uses qrcodejs from a CDN.
- Image DPI Calculator estimates print dimensions from pixels and selected DPI; it does not edit embedded DPI metadata.
- Protect PDF with Password is listed as a coming-soon placeholder. Secure PDF encryption is NOT implemented in this package. Do not use it to protect sensitive files.
- These additions have passed a JavaScript syntax check and structural package checks, but have not been exhaustively browser-tested across all file types/devices. Test each feature before promoting it publicly.
