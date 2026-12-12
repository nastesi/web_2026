
import { ItemService } from "./services/item-service.js";
import { HashRouter } from "./router/hash-router.js";

const service = new ItemService();
const page = document.querySelector(".course-details");

if (page) {
  const header = page.querySelector(".course-details__header");
  const enrollmentCard = page.querySelector(".course-enrollment-card");

  let courseId = new window.URLSearchParams(
    window.location.search
  ).get("id") || "2";

  let requestId = 0;

  const status = document.createElement("p");
  status.className = "course-details__status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  header.prepend(status);

  function makeText(tag, content) {
    const element = document.createElement(tag);
    element.textContent = content ?? "";
    return element;
  }

  function fillList(list, values = []) {
    if (!list) return;

    const fragment = document.createDocumentFragment();

    for (const value of values) {
      fragment.append(makeText("li", value));
    }

    list.replaceChildren(fragment);
  }

  function updateMeta(label, value) {
    const fields = header.querySelectorAll(
      ".course-details__meta > div"
    );

    for (const field of fields) {
      const dt = field.querySelector("dt");

      if (
        dt?.textContent.trim().toLowerCase() ===
        label.toLowerCase()
      ) {
        field.querySelector("dd").textContent = value;
        break;
      }
    }
  }

  function renderProgram(modules = []) {
    const section = page.querySelector(".course-program");

    section.querySelector(":scope > p").textContent =
      `${modules.length} modules in this course.`;

    section.querySelectorAll("details").forEach((element) => {
      element.remove();
    });

    const fragment = document.createDocumentFragment();

    modules.forEach((module, index) => {
      const details = document.createElement("details");
      details.open = index === 0;

      const heading = makeText(
        "summary",
        `Module ${index + 1}. ${module.title}`
      );

      const hours = makeText("p", module.duration || "");
      const topics = document.createElement("ul");

      fillList(topics, module.topics || []);

      details.append(heading, hours, topics);
      fragment.append(details);
    });

    section.append(fragment);
  }

  function renderInstructor(instructor) {
    const name = instructor?.name || "Course instructor";

    header.querySelector(
      ".course-details__instructor p"
    ).textContent = name;

    const card = page.querySelector(".instructor-card");
    const content = [makeText("h3", name)];

    if (instructor?.title) {
      content.push(makeText("p", instructor.title));
    }

    if (instructor?.bio) {
      content.push(makeText("p", instructor.bio));
    }

    card.replaceChildren(...content);
  }

  function renderReviews(reviews) {
    const list = page.querySelector(".student-reviews__list");
    const fragment = document.createDocumentFragment();

    if (reviews.length === 0) {
      const empty = makeText(
        "p",
        "No student reviews yet."
      );

      empty.className = "student-reviews__empty";
      fragment.append(empty);
    }

    for (const review of reviews) {
      const card = document.createElement("article");
      card.className = "review-card";

      const cardHeader = document.createElement("header");

      const author = makeText(
        "h3",
        review.author || "Student"
      );

      const time = makeText("time", review.date || "");

      if (review.date) {
        time.setAttribute("datetime", review.date);
      }

      cardHeader.append(author, time);

      const rating = makeText(
        "p",
        `Rating: ${review.rating} out of 5`
      );

      const quote = document.createElement("blockquote");
      quote.append(makeText("p", review.text || ""));

      card.append(cardHeader, rating, quote);
      fragment.append(card);
    }

    list.replaceChildren(fragment);

    const ratingText = [
      ...header.querySelectorAll(":scope > p")
    ].find(
      (element) =>
        !element.hasAttribute("itemprop") &&
        !element.hasAttribute("role")
    );

    if (ratingText) {
      if (reviews.length > 0) {
        const total = reviews.reduce(
          (sum, review) => sum + Number(review.rating),
          0
        );

        const average = total / reviews.length;

        ratingText.textContent =
          `Rating: ${average.toFixed(1)} out of 5 ` +
          `(${reviews.length} reviews)`;
      } else {
        ratingText.textContent = "No ratings yet";
      }
    }
  }

  function renderEnrollment(course) {
    const price = enrollmentCard.querySelector(
      "#course-price-title"
    );

    price.textContent = Number(course.price) === 0
      ? "Free"
      : `$${course.price}`;

    const link = enrollmentCard.querySelector("a");

    link.href =
      `enrollment.html?id=${encodeURIComponent(course.id)}`;

    link.hidden = false;

    const seats = enrollmentCard.querySelector(":scope > p");

    if (seats) {
      seats.textContent = Number.isInteger(course.seatsLeft)
        ? `${course.seatsLeft} seats left in this group`
        : "Enrollment is available";
    }

    const time = enrollmentCard.querySelector("time");

    if (time) {
      if (course.startDate) {
        time.setAttribute("datetime", course.startDate);

        time.textContent = new Date(
          `${course.startDate}T12:00:00`
        ).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric"
        });
      } else {
        time.removeAttribute("datetime");
        time.textContent = "To be announced";
      }
    }
  }

  function renderCourse(course, instructors, reviews) {
    header.querySelector("h1").textContent = course.title;

    header.querySelector(
      '[itemprop="description"]'
    ).textContent = course.description;

    header.querySelector(
      '.breadcrumbs [aria-current="page"]'
    ).textContent = course.title;

    updateMeta("Level", course.level);
    updateMeta("Duration", `${course.durationWeeks} weeks`);
    updateMeta("Format", "Online");
    updateMeta("Language", "English");

    fillList(
      page.querySelector(".course-learning ul"),
      course.outcomes || []
    );

    const audienceGroups = page.querySelectorAll(
      ".course-audience > section"
    );

    fillList(
      audienceGroups[0]?.querySelector("ul"),
      course.audience || []
    );

    fillList(
      audienceGroups[1]?.querySelector("ul"),
      course.prerequisites || []
    );

    renderProgram(course.modules || []);

    const instructor = instructors.find(
      (item) =>
        String(item.id) === String(course.instructorId)
    );

    renderInstructor(instructor);
    renderEnrollment(course);

    const courseReviews = reviews.filter(
      (item) =>
        String(item.courseId) === String(course.id)
    );

    renderReviews(courseReviews);

    document.title = `IT School | ${course.title}`;

    const description = document.querySelector(
      'meta[name="description"]'
    );

    if (description) {
      description.content = course.description;
    }
  }

  async function init() {
    const currentRequest = ++requestId;
    const requestedCourseId = courseId;

    status.textContent = "Loading course details...";

    try {
      const [course, instructors, reviews] =
        await Promise.all([
          service.getItem(requestedCourseId),
          service.getInstructors(),
          service.getReviews()
        ]);

      // Ignore outdated API responses after route changes.
      if (currentRequest !== requestId) {
        return;
      }

      renderCourse(course, instructors, reviews);
      status.textContent = "";

    } catch (error) {
      if (currentRequest !== requestId) {
        return;
      }

      console.error("Failed to load course details:", error);

      status.textContent =
        "Unable to load course details. Please check the API.";

      enrollmentCard.querySelector("a").hidden = true;
    }
  }

  // Hash router
  const detailRouter = new HashRouter({
    defaultPath: `/item/${courseId}`,

    onChange(route) {
      if (route.type === "item") {
        courseId = route.id;
        init();
      } else {
        window.location.assign("courses.html#/list");
      }
    }
  });

  detailRouter.start();
}
