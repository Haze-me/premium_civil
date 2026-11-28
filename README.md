# Apex Engineering & Construction

Demonstration website for a **fictional** civil engineering company.
Website concept by [HazeTech Automation](https://hazetech.online).
Production address: https://civil.hazetech.online

React, Vite, JavaScript, Tailwind CSS 4, Framer Motion, React Router and Lucide icons.
No backend.

Pages: `/`, `/about`, `/services`, `/projects`, `/projects/<id>` (one per concept),
`/approach`, `/contact`, plus a not-found screen. Routes are listed in `src/App.jsx`.

## Run it

Needs Node.js 20.19 or newer.

```powershell
npm install
```

```powershell
npm run dev
```

```powershell
npm run lint
```

```powershell
npm run build
```

```powershell
npm run preview
```

## What to edit

| To change | File |
|---|---|
| Phone, email, address, WhatsApp number and message, social links, credit | `src/data/site.js` |
| Services and their page details | `src/data/services.js` |
| Mission, values, safety and quality lists, FAQs, next steps | `src/data/company.js` |
| Project concepts and the form's project types | `src/data/projects.js` |
| Process stages | `src/data/process.js` |
| Photographs and their descriptions | `src/data/images.js` |
| Colours and fonts | `src/index.css` (`@theme`) |
| Title, description, social sharing tags | `index.html` |

## Deploy to Vercel

1. Create an empty GitHub repository, then from this folder:

   ```powershell
   git init -b main
   ```

   ```powershell
   git add .
   ```

   ```powershell
   git commit -m "Apex Engineering demonstration website"
   ```

   ```powershell
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   ```

   ```powershell
   git push -u origin main
   ```

2. At vercel.com choose **Add New > Project** and import that repository.
3. Confirm: framework **Vite**, build command `npm run build`, output directory `dist`.
   (`vercel.json` already sets these.) No environment variables are needed.
4. Click **Deploy** and test the temporary `*.vercel.app` address.

`vercel.json` rewrites every address to `index.html`, so opening or refreshing a page such as
`/about` works. A mistyped address shows the site's own not-found screen (marked `noindex`,
though the server still answers with status 200).

Tab titles and descriptions change per page (`src/hooks/usePageMeta.js`). Link previews in apps
such as WhatsApp do not run JavaScript, so they show the home page's title and picture for every
page. Per-page previews would need pre-rendering.

When you add a page or project, add its address to `public/sitemap.xml`.

## Connect civil.hazetech.online

1. In the Vercel project: **Settings > Domains > Add** `civil.hazetech.online`.
2. Vercel shows the DNS record to create, normally a **CNAME**. Copy its exact value.
3. Where the DNS for `hazetech.online` is managed (for Namecheap:
   **Domain List > Manage > Advanced DNS > Add New Record**):
   type `CNAME`, host `civil`, value as shown by Vercel, TTL automatic.
4. Add only this record. Do not change the records for the main domain.
   If a `civil` record already exists, check what uses it before replacing it.
5. Wait until Vercel shows the domain as valid. It issues HTTPS automatically.
6. Test the live address on a phone and a computer, then paste it into WhatsApp
   to check the sharing preview.

## Before using it for a real company

- Everything is illustrative: the company, the six projects and the contact details.
  Replace them with verified information, and only then remove the disclosures
  (project pages, footer, contact section, form). Also check the mission, values, safety, quality
  and process wording against what the real company actually does.
- The form **sends nothing**. Connect a form service or API in
  `src/components/ContactForm.jsx`, then rewrite its success and helper text,
  and add a privacy notice.
- Photographs come from Unsplash (https://unsplash.com/license) and load from its
  CDN. They are representative stock images, not the company's work. For a client
  site, use their own photographs, saved in `public/`.
- Update the domain in `index.html`, `src/data/site.js`, `src/hooks/usePageMeta.js` titles, `public/robots.txt` and `public/sitemap.xml`.
- To keep the fictional demo out of search results, add
  `<meta name="robots" content="noindex">` to `index.html`.
