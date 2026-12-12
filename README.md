# IT School — Online IT Courses Catalog

Educational website (variant 5) for **Lab 3 + Lab 4**, built with Vite, EJS,
SCSS (7-1/BEM), vanilla JavaScript ES modules, Axios and a mock JSON API.
The interface is in English. The project has **four pages**: Home (`index.html`),
Courses (`courses.html`), Course Details (`course-details.html`) and Enrollment
(`enrollment.html`). No UI framework is used.

## Run locally

Requirements: Node.js and npm.

```bash
npm ci
npm run dev:vite
```

- Vite website: <http://localhost:5173>
- json-server: <http://localhost:5174>
- Example API: <http://localhost:5174/topic5/courses>
- Example course details: <http://localhost:5173/course-details.html#/item/2>

Windows PowerShell: `npm.cmd ci` / `npm.cmd run dev:vite` if your execution
policy blocks the `npm.ps1` wrapper.

The `dev:vite` command starts Vite and json-server concurrently. Keep both
processes running for the complete demonstration. The original starter's Webpack
files are retained, but these four pages are built and submitted with **Vite**.

## Lab 4 functionality

| Feature | Implementation |
| --- | --- |
| API | `json-server@0.17.x` + Axios in `src/js/api/http.js` |
| Data service | `src/js/services/item-service.js` (`ItemService`) |
| Course rendering | `src/js/views/list-view.js` (`ListView`), using DOM elements and `DocumentFragment` |
| Pagination | `src/js/components/paginator.js` (`Paginator`), six courses per page |
| Filtering and searching | Category, level, duration, price, debounced search and sorting |
| URL state | `src/js/router/hash-router.js`: `#/list?...`, `#/item/ID` |
| Course details | Data-driven curriculum, audience, instructor, start date and reviews |
| Enrollment | Native HTML validation, course selection and demo POST to `/topic5/enrollments` |
| Cache | `localStorage` TTL of 60 seconds for GET calls, invalidated after likes PATCH |
| Loading and errors | Status messages on catalog, details and enrollment pages |
| Likes bonus | Immediate UI update, Axios PATCH and rollback if the request fails |
| Home testimonials | Two reviews per mobile page; four reviews without pagination on larger screens |

The mock dataset in `api/db.json` contains **18 courses**, 6 categories,
2 instructor profiles, 3 course reviews and an initially empty enrollment list.
Category filters on Home navigate to the corresponding Courses URL.

### Demonstration checks

1. Open `courses.html#/list`: six cards and three pages.
2. Search for `python`, apply a category filter, change sort order, refresh,
   and use Back/Forward — the state should be restored from the hash URL.
3. Open `course-details.html#/item/6` and follow **Enroll now**; the chosen
   course should be displayed in Enrollment.
4. Submit an enrollment with **fictional test data only**; verify POST in
   Network and the entry at `/topic5/enrollments`.
5. Click a heart: verify immediate UI change and PATCH to `/topic5/courses/:id`.
   To test rollback, load the page, switch Network to Offline, then click.
6. Check `localStorage` keys prefixed `it-school-api-v1:` and verify that
   repeated navigation within 60 seconds does not request cached data again.

## Quality checks

```bash
npm run lint
npm run build:vite
npm run preview:vite
```

The repository includes the SCSS source, not only compiled CSS. The SCSS uses
variables, functions, layout/typography mixins, responsive breakpoints,
responsive WebP images via `srcset`, utility classes, print rules and animation.

## Publish Lab 4 (separate from the existing Lab 3 Netlify site)

The **website and API are separate services**. A static Netlify deployment
cannot reach `http://localhost:5174` running on a visitor's computer.

1. Push the updated project, including `api/db.json`, `api/routes.json`,
   `package-lock.json` and all source files, to your Lab 4 GitHub repository.
2. Create a **Render Web Service** connected to that repository. Configure:
   - Runtime: Node
   - Build command: `npm ci --include=dev`
   - Start command:
     `npx json-server --watch api/db.json --routes api/routes.json --host 0.0.0.0 --port $PORT`
   - Confirm the public URL serves `/topic5/courses` and `/topic5/courses/2`.
3. Copy `.env.production.example` to `.env.production` in the local project,
   replace the example URL with your **actual Render HTTPS URL** (no trailing
   `/topic5`). Do not commit `.env.production`.
4. Run `npm run build:vite`; manually upload **only `dist/`** to a **new**
   Netlify Drop site. Do not overwrite the published Lab 3 site.
5. In a private browser window, open the new Netlify address and verify Home,
   Courses, Course Details and Enrollment with your local dev servers **stopped**.
   In Network, Axios requests must go to Render, not `localhost`.

`VITE_API_URL` is a public configuration value, not a password. Production
builds created **without** it intentionally use `/api-not-configured` and will
not have a working API. Configure the URL first.

### Hosting and privacy limitations

- The mock json-server is a **demo, not a secure production database**: public
  GET/POST/PATCH endpoints have no authentication. Use fictional form values;
  never submit real email addresses, phone numbers or other private data.
- File-based changes to `db.json` on an ephemeral hosting instance may be lost
  after a restart or redeploy. Free instances may also sleep when idle, so first
  loading can be slow; the Axios timeout allows up to 90 seconds.
- No payment or email is actually processed. Enrollment only stores a demo POST.
- For persistent, authenticated data a proper API and database are required.

## Main project structure

```text
api/db.json                       Courses, teachers, reviews, demo enrollments
api/routes.json                   json-server route aliases
src/partials/                    EJS shared Header and Footer
src/styles/                      SCSS 7-1, BEM, responsive styling
src/js/api/http.js                Axios client and deployment URL
src/js/services/item-service.js   API service and local cache
src/js/views/list-view.js         Dynamic course cards
src/js/components/paginator.js    Pagination
src/js/router/hash-router.js      Hash routing
src/js/courses-catalog.js         Catalog controller, filters, likes
src/js/course-details.js         Course details controller
src/js/enrollment.js             Enrollment form controller
src/js/mobile-ui.js              Menu and filter-panel UI
src/js/testimonials.js            Home testimonial pagination
```

For a summary of development and AI assistance, see `DEVLOG.md` and `Prompts.md`.
