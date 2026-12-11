/* global FormData */
const burger = document.querySelector(".site-header__burger");
const navigation = document.querySelector(".site-header__nav");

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
    if (!burger.contains(event.target) &&
        !navigation.contains(event.target)) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) closeMenu();
  });
}

const filtersButton = document.querySelector(
  ".courses-catalog__filters-button"
);
const filtersPanel = document.querySelector("#course-filters");
const filtersForm = filtersPanel?.querySelector(".filters__form");

if (filtersButton && filtersPanel && filtersForm) {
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

  const courseCards = [
    ...document.querySelectorAll(".courses-list__grid .course-card")
  ];

  const courseCount = document.querySelector(".courses-list__count");
  const pagination = document.querySelector(".courses-list .pagination");

  filtersForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(filtersForm);
    const categories = data.getAll("category");
    const levels = data.getAll("level");
    const duration = data.get("duration") || "any";
    const price = data.get("price") || "any";

    let visibleCount = 0;

    courseCards.forEach((card) => {
      const category = card.querySelector(
        ".course-card__category"
      )?.textContent.trim().toLowerCase();

      const details = [...card.querySelectorAll(
        ".course-card__details div"
      )];

      const getDetail = (label) => {
        const item = details.find((detail) =>
          detail.querySelector("dt")?.textContent
            .trim().toLowerCase() === label
        );

        return item?.querySelector("dd")?.textContent.trim() || "";
      };

      const level = getDetail("level").toLowerCase();
      const weeks = parseInt(getDetail("duration"), 10);
      const coursePrice = Number(
        getDetail("price").replace(/[^0-9.]/g, "")
      );

      const matchesCategory =
        categories.length === 0 || categories.includes(
          category?.replace(/\s+/g, "-")
        );

      const matchesLevel =
        levels.length === 0 || levels.includes(level);

      const matchesDuration =
        duration === "any" ||
        (duration === "1-4" && weeks >= 1 && weeks <= 4) ||
        (duration === "5-plus" && weeks >= 5);

      const matchesPrice =
        price === "any" ||
        (price === "free" && coursePrice === 0) ||
        (price === "paid" && coursePrice > 0);

      const visible =
        matchesCategory &&
        matchesLevel &&
        matchesDuration &&
        matchesPrice;

      card.hidden = !visible;
      if (visible) visibleCount++;
    });

    if (courseCount) {
      courseCount.textContent =
        `${visibleCount} ${visibleCount === 1 ? "course" : "courses"}`;
    }

    if (pagination) {
      pagination.hidden = true;
    }

    closeFilters();
  });

  filtersForm.addEventListener("reset", () => {
    courseCards.forEach((card) => {
      card.hidden = false;
    });

    if (courseCount) {
      courseCount.textContent = `${courseCards.length} courses`;
    }

    if (pagination) {
      pagination.hidden = false;
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1280) closeFilters();
  });
}
