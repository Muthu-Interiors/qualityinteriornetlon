# Quality Interior & Team

A responsive, single-page website for Quality Interior & Team, serving residential and commercial clients in Dindigul, Tamil Nadu. The site is built with plain HTML, CSS, and JavaScript and has no build step or package dependencies.

## Project files

- `index.html` — page content, SEO metadata, LocalBusiness structured data, and the enquiry form.
- `style.css` — layout, responsive styles, animation, and visual design.
- `script.js` — navigation, project gallery, motion, and Formspree form submission.
- `assets/` — project photography and SVG interface icons used by the page.

Keep the entry files and `assets/` directory together at the published site root. Image paths in the HTML point to files in `assets/`; if an image is renamed or removed, update both its visible image path and its gallery `data-full` path.

## Run locally

From the project root, start any static HTTP server. For example, with Python installed:

```sh
python -m http.server 8000
```

Then open <http://localhost:8000>. Do not open `index.html` using a `file://` URL; browsers restrict some form and script behavior when a page is opened that way.

## Publish with GitHub Pages

1. Push the site files to the repository's deployment branch.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the deployment branch and the repository root (`/`), then save.
4. Wait for the Pages deployment to finish and open the published URL from the Pages settings.

GitHub Pages serves static files. It does not execute PHP. The enquiry form on this site posts to Formspree, so the published site does not need a PHP runtime or server configuration. Do not use `send-enquiry.php` as the form handler on GitHub Pages.

When a final public domain is in use, update the canonical and social-sharing metadata in `index.html` to that exact HTTPS URL and configure the domain in GitHub Pages. Do not add a `CNAME` file until the domain is confirmed and its DNS is configured.

## Enquiry form

The form is connected to the Formspree endpoint configured in `index.html`. Form submissions go through Formspree to the recipient configured in the Formspree dashboard. The visitor's `email` field is retained as the reply-to address. Formspree plan limits and notification settings are managed in that dashboard.

Before launch, confirm that the Formspree project is active, the recipient email is verified, and a real submission reaches the intended inbox. The form reports sending, success, and failure states on the page. Do not place private API keys or account credentials in this static repository.

## Content and contact details

The current site presents interior design, Netlon solutions, ceiling designs, PVC doors, and uPVC windows. Update the page copy, image alternative text, project categories, and LocalBusiness details together when the business information changes. The business contact details currently shown on the site are:

- Phone: +91 86086 99450
- Email: qualityinteriornetlon@gmail.com
- Location: Dindigul, Tamil Nadu, India

SEO title, description, Open Graph basics, and LocalBusiness JSON-LD are maintained in the `<head>` section of `index.html`. Keep those details consistent with the visible business information and the final public domain.

## Accessibility and performance notes

- Project and approach photos load lazily; the hero image loads immediately.
- Decorative icons use empty alternative text, while content images have descriptive alternatives.
- Users can zoom the page on mobile. Animation is reduced when the device requests reduced motion.
- There are no external JavaScript or CSS packages to install.
