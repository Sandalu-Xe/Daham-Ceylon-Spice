# Daham Ceylon Spice

React, TypeScript and Vite website for Daham Ceylon Spice. Includes the product collection, gallery with full-size previews, certification documents, and a shared inquiry form.

## Run locally

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3001. Vite serves the site on port 3001. No API keys are required. Set `DISABLE_HMR=true` only when the hosting environment requires it.

## Project structure

```text
src/
  components/
    certificates/  Certificate document gallery
    contact/       Shared contact section and inquiry form
    home/          Hero, features and featured products
    icons/         Shared SVG icons
    layout/        Navigation, footer and animated routes
    products/      Product card, carousel and image preview
  config/          Business details and navigation links
  data/            Product catalog, certificates and API gallery data
  hooks/           Theme and inquiry form lifecycle
  pages/           Route-level composition
  services/        External inquiry submission
  types/           Shared product types
  utils/           Class names and responsive image URLs
worker/            Cloudflare Worker API and static-asset fallback
assets/            Original product photos (not publicly served)
public/assets/     All website media: products, logo, backgrounds and certificates
scripts/           Reproducible image preparation
tests/            Catalog, form and rendering regression checks
vite.config.ts     Vite development server and local API middleware
```

## Content changes

- Products: edit `src/data/products.ts`. Keep IDs unique and stable. `image` is the front photo; optional `images` lists the front and back in that order. Cards rotate to the back on mouse hover or tap; the back image loads only on first interaction. Only the active card title changes color.
- Images: full-resolution PNGs live in `public/assets/images`. Cards use 320px, 480px and 960px compressed transparent WebP thumbnails in `public/assets/images/optimized`; previews use the original full-resolution image.
- Certificates: edit `src/data/certificates.ts`; store the actual documents in `public/assets/certificates`.
- Contact details and navigation: edit `src/config/site.ts`.
- Local and deployed `/api/images` endpoints share `src/data/gallery.ts`, derived from the same product catalog as the website.

Navigation uses clean paths such as `/collection` and `/certification`. Existing `/#/collection` links are converted to clean URLs on arrival. Cloudflare SPA fallback handles direct page loads. The collection carousel plays every five seconds, pauses on hover/focus or when hidden, and respects reduced-motion preferences.

## Image preparation

Original photos are preserved in `assets/source-products`. Background removal changes the alpha channel without redrawing packet text. These scripts require a separate Python environment with Pillow and, for background removal, `rembg[cpu]`.

```sh
python scripts/prepare-product-cutouts.py
python scripts/optimize-product-images.py
```

The background-removal tool downloads its model on first use. Inspect newly prepared cutouts before publishing. Regenerate thumbnails whenever a product PNG changes.

## Checks

```sh
npm run typecheck
npm test
npm run build
npm run format:check
```

`npm run check` runs type checks, tests and the production build. `npm run format` formats source files and documentation. Tests mock inquiry requests; they never send email.

## Deployment

### Cloudflare Workers

`wrangler.jsonc` deploys the Vite `dist` folder and `worker/index.ts` together. Static files are served directly by Cloudflare; `/api/*` requests go to the Worker. `/api/images` returns the shared product catalog. Unknown API routes return JSON 404 responses. The SPA fallback supports website navigation, including the existing hash routes.

To connect this repository in Cloudflare **Workers & Pages → Create → Import a repository**, choose **Workers** and use:

| Setting           | Value                                       |
| ----------------- | ------------------------------------------- |
| Repository        | `Sandalu-Xe/Daham-Ceylon-Spice`             |
| Production branch | `main`                                      |
| Root directory    | Repository root                             |
| Build command     | Leave empty (Wrangler builds automatically) |
| Deploy command    | `npx wrangler deploy`                       |
| Worker name       | `daham-ceylon-spice`                        |

Use Node.js 22 or newer in the build environment. No database, R2 bucket, application secrets, or custom domain is required. Cloudflare supplies a `workers.dev` URL after deployment. Add a custom domain later in the Worker's settings if desired.

Wrangler runs `npm run build` through the `build.command` setting before deploying, so `dist` is created even on a fresh checkout. Keep the dashboard deploy command as `npx wrangler deploy`. A separate dashboard build command is unnecessary and would build the site twice. This uses [Wrangler custom builds](https://developers.cloudflare.com/workers/wrangler/custom-builds/).

For deployment from your computer:

```sh
npx wrangler login
npm run deploy
```

Choose the intended Cloudflare account when prompted. Authentication belongs in Wrangler's login or Cloudflare's build settings, never in the repository.

To test the production build in the local Workers runtime:

```sh
npm run preview:worker
```

Open http://localhost:8787 and check `/api/images`, `/gallery`, and `/certification`. `npm run deploy:check` builds and validates the Worker bundle without publishing. The ordinary `npm run dev` server remains available on port 3001 by default.

Production uses the Cloudflare Worker; local development and preview use Vite. The unused Express hosting layer has been removed.

Workers static asset routing follows the [Cloudflare documentation](https://developers.cloudflare.com/workers/static-assets/binding/).

## Inquiry email with Resend

Both website forms submit to `POST /api/inquiries`. The Cloudflare Worker sends the customer's email and complete message to `dahamceylonspice@gmail.com` through Resend. The sender is `Daham Ceylon Spice <inquiries@dahamceylonspices.com>`; Reply-To is the customer's email. The recipient is fixed on the server, never accepted from the browser.

Verify `dahamceylonspices.com` in Resend, create a sending API key, and save it securely:

```sh
npx wrangler secret put RESEND_API_KEY
npm run deploy
```

`INQUIRY_FROM` is configured in `wrangler.jsonc`. Do not put the API key there or in frontend code. Cloudflare stores production secrets separately from Git. The endpoint validates email and message length, limits request size, rejects foreign browser origins, and rate limits submissions to approximately five per minute per IP at each Cloudflare location. A success response means Resend accepted the email; check Resend delivery logs and the destination inbox for delivery confirmation.

For local email testing, create an ignored `.dev.vars` file with `RESEND_API_KEY=your_key`, then run `npm run preview:worker` in a second terminal. Vite on port 3001 proxies `/api/inquiries` to the Worker on port 8787. Production secrets are not automatically downloaded to local development. Submitting with a real local key sends a real email. Automated tests mock Resend and never send mail.

Deploy the changes, submit one inquiry yourself, and confirm it arrives in the business Gmail inbox. Use Gmail Reply to respond directly to the customer.
