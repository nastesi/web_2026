# Development log — IT School

## Lab 3 (December 2026)
- Built responsive Home, Courses, Course Details and Enrollment pages from a
  consistent design using Vite, EJS, SCSS 7-1, BEM and shared header/footer.
- Tuned mobile, tablet and desktop layouts; fixed pagination and testimonial
  presentation, card sizing, filters and form controls.
- Published the Lab 3 static version separately on Netlify.

## Lab 4 (December 2026)
- Added json-server course data and Axios service (`ItemService`).
- Converted the Courses catalog to DOM-created cards using `ListView` and
  `Paginator`; implemented category/level/duration/price filters, search,
  sorting and URL state via a hash router.
- Implemented dynamic course details and demo Enrollment POST with built-in
  form validation; added a 60-second localStorage GET cache.
- Added optimistic course likes with PATCH/rollback and interactive mobile
  testimonial pagination.
- Fixed links in Home/Footer, accessible navigation state, a misleading email
  confirmation promise, SCSS testimonial overrides and publishing settings.
- Removed a test enrollment containing contact details before publication.

## Final checks before submission
- Run `npm run lint` and `npm run build:vite` on Windows.
- Demonstrate API success and failure, browser navigation, 360/768/1280 px
  layouts, and the offline rollback test.
- Publish Lab 4 API and a new Netlify site, then test them without local servers.
