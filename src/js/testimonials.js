
const section = document.querySelector(".testimonials");

if (section) {
  const list = section.querySelector(".testimonials__list");
  const pagination = section.querySelector(
    ".testimonials__pagination"
  );

  const cards = [
    ...list.querySelectorAll(
      ":scope > .testimonial-card:not(.testimonial-card--mobile-copy)"
    )
  ];

  const mobile = window.matchMedia("(max-width: 767px)");

  let currentPage = 1;

  function render() {
    const perPage = mobile.matches ? 2 : cards.length;
    const pageCount = Math.ceil(cards.length / perPage);

    currentPage = Math.min(
      currentPage,
      Math.max(pageCount, 1)
    );

    cards.forEach((card, index) => {
      const start = (currentPage - 1) * perPage;
      card.hidden = index < start || index >= start + perPage;
    });

    pagination.hidden = pageCount <= 1;

    const fragment = document.createDocumentFragment();

    for (let page = 1; page <= pageCount; page++) {
      const button = document.createElement("button");

      button.type = "button";
      button.dataset.page = String(page);
      button.textContent = String(page);

      button.setAttribute(
        "aria-label",
        `Testimonials page ${page}`
      );

      if (page === currentPage) {
        button.setAttribute("aria-current", "page");
      }

      fragment.append(button);
    }

    pagination.replaceChildren(fragment);
  }

  pagination.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-page]");

    if (!button || !pagination.contains(button)) {
      return;
    }

    const nextPage = Number(button.dataset.page);

    if (!Number.isSafeInteger(nextPage)) {
      return;
    }

    currentPage = nextPage;
    render();
  });

  mobile.addEventListener("change", () => {
    currentPage = 1;
    render();
  });

  render();
}
