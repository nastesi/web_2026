
export class ListView {
  constructor(container) {
    this.container = container;
  }

  createCard(course, categoryName, isLiked, isSaving) {
    const card = document.createElement("article");
    card.className = "course-card";

    const category = document.createElement("p");
    category.className = "course-card__category";
    category.textContent = categoryName;

    const title = document.createElement("h3");
    title.textContent = course.title;

    const description = document.createElement("p");
    description.textContent = course.description;

    const details = document.createElement("dl");
    details.className = "course-card__details";

    const fields = [
      ["Level", course.level],
      ["Duration", `${course.durationWeeks} weeks`],
      ["Price", Number(course.price) === 0 ? "Free" : `$${course.price}`]
    ];

    for (const [label, value] of fields) {
      const group = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");

      dt.textContent = label;
      dd.textContent = value;

      group.append(dt, dd);
      details.append(group);
    }

    const link = document.createElement("a");
    link.href = `course-details.html#/item/${course.id}`;
    link.textContent = "See details";

    const likeButton = document.createElement("button");
    likeButton.type = "button";
    likeButton.className = "course-card__like";
    likeButton.dataset.likeId = String(course.id);
    likeButton.disabled = isSaving;

    likeButton.setAttribute("aria-pressed", String(isLiked));
    likeButton.setAttribute(
      "aria-label",
      `${isLiked ? "Unlike" : "Like"} ${course.title}. ${Number(course.likes) || 0} likes`
    );

    const heart = document.createElement("span");
    heart.className = "course-card__like-icon";
    heart.setAttribute("aria-hidden", "true");
    heart.textContent = isLiked ? "♥" : "♡";

    const amount = document.createElement("span");
    amount.className = "course-card__like-count";
    amount.textContent = String(Number(course.likes) || 0);

    likeButton.append(heart, amount);

    card.append(
      category,
      title,
      description,
      details,
      link,
      likeButton
    );

    return card;
  }

  render(
    courses,
    categories,
    likedIds = new Set(),
    savingIds = new Set()
  ) {
    const fragment = document.createDocumentFragment();

    for (const course of courses) {
      const category = categories.find(
        (item) => Number(item.id) === Number(course.categoryId)
      );

      const id = String(course.id);

      fragment.append(
        this.createCard(
          course,
          category?.name || "Other",
          likedIds.has(id),
          savingIds.has(id)
        )
      );
    }

    this.container.replaceChildren(fragment);
  }
}
