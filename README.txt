TOOLNEST WEBSITE - UPDATED SEO VERSION

WHAT IS INCLUDED
- Homepage with all 12 tool names and links written directly into the HTML.
- 12 individual SEO-friendly tool pages under /tools/.
- Existing PDF and image processing tools and styling.
- About, Privacy, Terms and Contact pages.
- Updated sitemap.xml and robots.txt.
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
5. Open the live site and check the homepage plus all 12 tool URLs.
6. Test each tool with a small sample file and then a larger file.

SEO CHECKS AFTER DEPLOYMENT
- Visit https://toolnest.muradazmat.workers.dev/sitemap.xml and confirm it opens.
- Visit https://toolnest.muradazmat.workers.dev/robots.txt and confirm it opens.
- Add the site to Google Search Console and submit sitemap.xml.
- Use URL Inspection to request indexing for the homepage and individual tool pages.
- Indexing is controlled by Google and is not guaranteed.

TOOL LIMITATIONS TO DISCLOSE
- Compress PDF currently re-saves the PDF; it does not recompress embedded images and cannot guarantee a smaller output.
- Resize Image to KB adjusts JPG quality only; it does not automatically reduce image dimensions. Exact target size is not guaranteed.
- Image Cropper uses pixel coordinates measured from the top-left of the source image.
- PDF-to-JPG downloads a ZIP archive containing each page as a JPG.

TESTING NOTE
The package has been updated structurally, but every browser, device, file type and file size combination has not been exhaustively tested. Test before promoting the tools publicly.
