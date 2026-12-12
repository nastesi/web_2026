# IT School API — Lab 4, topic 5

The project uses `json-server@0.17.x` with the route aliases from `api/routes.json`.
The source file is `api/db.json` (18 demo courses, 6 categories, 2 instructors,
3 Python course reviews, and an initially empty list of enrollments).

From the project root, start the site and local API together:

```bash
npm run dev:vite
```

Or start only the API:

```bash
npx json-server --watch api/db.json --routes api/routes.json --port 5174
```

## Public paths

| Method | Path | Description |
| --- | --- | --- |
| GET | `/topic5/courses` | All courses; filter/search/sort locally in the app |
| GET | `/topic5/courses/:id` | Single course and its curriculum |
| PATCH | `/topic5/courses/:id` | Demo likes counter (`{ "likes": 1 }`) |
| GET | `/topic5/categories` | Category names and IDs |
| GET | `/topic5/instructors` | Instructor profiles |
| GET | `/topic5/reviews` | Course reviews (`courseId` refers to a course) |
| POST | `/topic5/enrollments` | Demo enrollment, **fictional test values only** |
| GET | `/topic5/enrollments` | Demo submissions (not access-controlled) |

Example: `http://localhost:5174/topic5/courses/2`

All paths above are rewritten by `api/routes.json` to their `t5_*`
collections in `api/db.json`.

**Safety:** json-server is not a production backend. It offers no authentication,
its demo enrollment endpoints are publicly readable, and file-based writes on
free ephemeral hosting may be lost after restarts. Do not store real personal
information or payment details. No real payment or email is processed.

For deployment instructions and frontend `VITE_API_URL` configuration, see
[README](../README.md).
