
const burger = document.querySelector(".site-header__burger");
const navigation = document.querySelector(".site-header__nav");

// Mark only the exact current navigation page.
const currentPage = window.location.pathname.split("/").pop() || "index.html";

navigation?.querySelectorAll("a").forEach((link) => {
  if (link.getAttribute("href") === currentPage &&
      ["index.html", "courses.html"].includes(currentPage)) {
    link.setAttribute("aria-current", "page");
  } else {
    link.removeAttribute("aria-current");
  }
});

if (burger && navigation) {
  const closeMenu = () => {
    burger.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    burger.setAttribute("aria-label", "Open navigation menu");
  };

  burger.addEventListener("click", () => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";

    burger.setAttribute("aria-expanded", String(!isOpen));
    burger.setAttribute(
      "aria-label",
      isOpen ? "Open navigation menu" : "Close navigation menu"
    );

    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (
      !burger.contains(event.target) &&
      !navigation.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) closeMenu();
  });
}

// Mobile filters panel
const filtersButton = document.querySelector(
  ".courses-catalog__filters-button"
);

const filtersPanel = document.querySelector("#course-filters");

if (filtersButton && filtersPanel) {
  const closeFilters = () => {
    filtersPanel.classList.remove("is-open");
    filtersButton.setAttribute("aria-expanded", "false");
  };

  filtersButton.addEventListener("click", () => {
    const isOpen = filtersPanel.classList.toggle("is-open");
    filtersButton.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeFilters();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1280) closeFilters();
  });
}
