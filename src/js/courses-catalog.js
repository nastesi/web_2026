
import { ItemService } from "./services/item-service.js";
import { ListView } from "./views/list-view.js";
import { Paginator } from "./components/paginator.js";
import { HashRouter } from "./router/hash-router.js";

const service = new ItemService();

const grid = document.querySelector(".courses-list__grid");
const count = document.querySelector(".courses-list__count");
const paginationElement = document.querySelector(".pagination");
const filtersForm = document.querySelector("#course-filter-form");
const search = document.querySelector("#course-search");
const sort = document.querySelector("#course-sort");
const status = document.querySelector("#courses-status");

const listView = new ListView(grid);
const paginator = new Paginator(paginationElement, 6);

const LIKED_KEY = "it-school-liked-courses-v1";

const likedIds = new Set();
const savingIds = new Set();

try {
  const stored = JSON.parse(
    window.localStorage.getItem(LIKED_KEY) || "[]"
  );

  if (Array.isArray(stored)) {
    stored.forEach((id) => likedIds.add(String(id)));
  }
} catch (error) {
  console.warn("Could not read liked courses:", error);
}

let courses = [];
let categories = [];
let searchTimer;

const state = {
  query: "",
  sort: "default",
  categories: [],
  levels: [],
  duration: "any",
  price: "any"
};

function getVisibleCourses() {
  const filtered = courses.filter((course) => {
    const category = categories.find(
      (item) => Number(item.id) === Number(course.categoryId)
    );

    const categorySlug = (category?.name || "")
      .toLowerCase()
      .replace(/\s+/g, "-");

    const matchesSearch =
      `${course.title} ${course.description}`
        .toLowerCase()
        .includes(state.query);

    const matchesCategory =
      state.categories.length === 0 ||
      state.categories.includes(categorySlug);

    const matchesLevel =
      state.levels.length === 0 ||
      state.levels.includes(course.level.toLowerCase());

    const matchesDuration =
      state.duration === "any" ||
      (state.duration === "1-4" &&
        course.durationWeeks >= 1 &&
        course.durationWeeks <= 4) ||
      (state.duration === "5-plus" &&
        course.durationWeeks >= 5);

    const matchesPrice =
      state.price === "any" ||
      (state.price === "free" && Number(course.price) === 0) ||
      (state.price === "paid" && Number(course.price) > 0);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesLevel &&
      matchesDuration &&
      matchesPrice
    );
  });

  if (state.sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sort === "title") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  return filtered;
}

function render() {
  const visible = getVisibleCourses();
  const totalPages = Math.ceil(visible.length / paginator.pageSize);

  if (paginator.page > Math.max(1, totalPages)) {
    paginator.page = 1;
  }

  count.textContent =
    `${visible.length} ${visible.length === 1 ? "course" : "courses"}`;

  
    listView.render(
        paginator.getPageItems(visible),
        categories,
        likedIds,
        savingIds
    );


  paginator.render(visible.length, () => {
    updateUrl();
  });

  status.textContent =
    visible.length === 0 ? "No courses found." : "";
}


function updateLikeButton(course) {
  const id = String(course.id);

  const button = [
    ...grid.querySelectorAll("button[data-like-id]")
  ].find(
    (element) => element.dataset.likeId === id
  );

  if (!button) return;

  const liked = likedIds.has(id);

  button.disabled = savingIds.has(id);

  button.setAttribute("aria-pressed", String(liked));
  button.setAttribute(
    "aria-label",
    `${liked ? "Unlike" : "Like"} ${course.title}. ${Number(course.likes) || 0} likes`
  );

  button.querySelector(
    ".course-card__like-icon"
  ).textContent = liked ? "♥" : "♡";

  button.querySelector(
    ".course-card__like-count"
  ).textContent = String(Number(course.likes) || 0);
}

grid.addEventListener("click", async (event) => {
  const button = event.target.closest(
    "button[data-like-id]"
  );

  if (!button || !grid.contains(button)) {
    return;
  }

  const id = button.dataset.likeId;

  const course = courses.find(
    (item) => String(item.id) === id
  );

  if (!course || savingIds.has(id)) {
    return;
  }

  const wasLiked = likedIds.has(id);
  const oldLikes = Number(course.likes) || 0;

  const nextLikes = Math.max(
    0,
    oldLikes + (wasLiked ? -1 : 1)
  );

  // Optimistic update
  course.likes = nextLikes;

  if (wasLiked) {
    likedIds.delete(id);
  } else {
    likedIds.add(id);
  }

  savingIds.add(id);
  status.textContent = "";

  updateLikeButton(course);

  try {
    const saved = await service.updateLikes(
      id,
      nextLikes
    );

    const savedLikes = Number(saved?.likes);

    if (Number.isFinite(savedLikes)) {
      course.likes = Math.max(0, savedLikes);
    }

    try {
      window.localStorage.setItem(
        LIKED_KEY,
        JSON.stringify([...likedIds])
      );
    } catch (error) {
      console.warn(
        "Could not remember liked courses:",
        error
      );
    }
  } catch (error) {
    // Rollback after failed PATCH
    console.error("Could not save like:", error);

    course.likes = oldLikes;

    if (wasLiked) {
      likedIds.add(id);
    } else {
      likedIds.delete(id);
    }

    status.textContent =
      "Could not save your like. Please try again.";
  } finally {
    savingIds.delete(id);
    updateLikeButton(course);
  }
});


function restoreFromUrl(params) {
  state.query = (params.get("q") || "").trim().toLowerCase();

  const allowedSort = [
    "default",
    "price-asc",
    "price-desc",
    "title"
  ];

  const requestedSort = params.get("sort") || "default";
  state.sort = allowedSort.includes(requestedSort)
    ? requestedSort
    : "default";

  state.categories = params.getAll("category");
  state.levels = params.getAll("level");

  state.duration = params.get("duration") || "any";
  state.price = params.get("price") || "any";

  const requestedPage = Number(params.get("page") || 1);
  paginator.page = Number.isSafeInteger(requestedPage) &&
    requestedPage >= 1
    ? requestedPage
    : 1;

  search.value = state.query;
  sort.value = state.sort;

  for (const input of filtersForm.querySelectorAll(
    'input[name="category"]'
  )) {
    input.checked = state.categories.includes(input.value);
  }

  for (const input of filtersForm.querySelectorAll(
    'input[name="level"]'
  )) {
    input.checked = state.levels.includes(input.value);
  }

  for (const input of filtersForm.querySelectorAll(
    'input[name="duration"]'
  )) {
    input.checked = input.value === state.duration;
  }

  for (const input of filtersForm.querySelectorAll(
    'input[name="price"]'
  )) {
    input.checked = input.value === state.price;
  }
}

const router = new HashRouter({
  defaultPath: "/list",

  onChange(route) {
    if (route.type === "item") {
      window.location.assign(
        `course-details.html#/item/${route.id}`
      );
      return;
    }

    if (route.type !== "list") {
      status.textContent = "Page not found.";
      grid.replaceChildren();
      paginationElement.hidden = true;
      return;
    }

    restoreFromUrl(route.params);
    render();
  }
});

function updateUrl() {
  const params = new window.URLSearchParams();

  if (state.query) {
    params.set("q", state.query);
  }

  if (state.sort !== "default") {
    params.set("sort", state.sort);
  }

  for (const category of state.categories) {
    params.append("category", category);
  }

  for (const level of state.levels) {
    params.append("level", level);
  }

  if (state.duration !== "any") {
    params.set("duration", state.duration);
  }

  if (state.price !== "any") {
    params.set("price", state.price);
  }

  if (paginator.page > 1) {
    params.set("page", String(paginator.page));
  }

  router.goList(params);
}

filtersForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new window.FormData(filtersForm);

  state.categories = formData.getAll("category");
  state.levels = formData.getAll("level");
  state.duration = formData.get("duration") || "any";
  state.price = formData.get("price") || "any";

  paginator.page = 1;
  updateUrl();

  const filtersPanel = document.querySelector("#course-filters");
  const filtersButton = document.querySelector(
    ".courses-catalog__filters-button"
  );

  filtersPanel?.classList.remove("is-open");
  filtersButton?.setAttribute("aria-expanded", "false");
});

filtersForm.addEventListener("reset", () => {
  state.categories = [];
  state.levels = [];
  state.duration = "any";
  state.price = "any";

  paginator.page = 1;
  updateUrl();
});

search.addEventListener("input", () => {
  window.clearTimeout(searchTimer);

  searchTimer = window.setTimeout(() => {
    state.query = search.value.trim().toLowerCase();
    paginator.page = 1;
    updateUrl();
  }, 300);
});

sort.addEventListener("change", () => {
  state.sort = sort.value;
  paginator.page = 1;
  updateUrl();
});

async function init() {
  status.textContent = "Loading courses...";

  try {
    [courses, categories] = await Promise.all([
      service.getItems(),
      service.getCategories()
    ]);

    router.start();
  } catch (error) {
    console.error("Failed to load courses:", error);
    status.textContent =
      "Failed to load courses. Check that json-server is running.";
    count.textContent = "0 courses";
    grid.replaceChildren();
    paginationElement.hidden = true;
  }
}

init();
