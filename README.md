# Hire2Need – React Website (multi-page)

Vite + React. Scroll animations use IntersectionObserver / requestAnimationFrame (`src/hooks.js`).
Routing is a tiny built-in History-API router (`src/router.jsx`) with the same API style as
react-router (`Link`, `useNavigate`, `useParams`, `useSearchParams`). To switch to react-router-dom,
`npm i react-router-dom` and change the imports from `./router` to `react-router-dom`.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Pages
| URL | Page |
|---|---|
| `/` | Home |
| `/find-jobs` | Job listing: search, category / type / work-mode / experience filters (kept in the URL), sort, saved jobs, load more, job alerts (`#alerts`) |
| `/jobs/:id` | Job details + apply form (resume upload), similar jobs |
| `/employers` | Hire Talent: services (`#services`), process, FAQ, enquiry form (`#enquiry`) |
| `/about` | About Us |
| `/contact` | Contact details + message form |
| `/privacy-policy`, `/terms` | Legal pages (template text – have it reviewed) |
| anything else | 404 |

## Where to edit
- `src/data.js` – jobs (SAMPLE data), categories, services, FAQs, contact details (placeholders), nav/footer links
- Forms (`Enquiry.jsx`, `pages/Contact.jsx`, `pages/JobDetail.jsx`, alert form in `pages/FindJobs.jsx`) currently `console.log` – connect them to your backend / email service
- `public/images/` – replace the screenshot crops with your original image files (same names)

## Deploying
This is a single-page app, so the host must serve `index.html` for every URL.
`public/_redirects` (Netlify / Cloudflare Pages) and `vercel.json` (Vercel) are included.
