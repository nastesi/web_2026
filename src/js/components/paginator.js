
export class Paginator {
  constructor(container, pageSize = 2) {
    this.container = container;
    this.pageSize = pageSize;
    this.page = 1;
    this.onPageChange = null;

    this.container.addEventListener("click", (event) => {
      const link = event.target.closest("a[data-page]");

      if (!link || !this.container.contains(link)) {
        return;
      }

      event.preventDefault();

      const nextPage = Number(link.dataset.page);

      if (!Number.isSafeInteger(nextPage) || nextPage < 1) {
        return;
      }

      if (nextPage === this.page) {
        return;
      }

      this.page = nextPage;
      this.onPageChange?.();
    });
  }

  getPageItems(items) {
    const start = (this.page - 1) * this.pageSize;
    return items.slice(start, start + this.pageSize);
  }

  render(totalItems, onPageChange) {
    this.onPageChange = onPageChange;

    const totalPages = Math.ceil(totalItems / this.pageSize);
    this.container.hidden = totalPages <= 1;

    const list = document.createElement("ol");

    for (let page = 1; page <= totalPages; page++) {
      const item = document.createElement("li");
      const link = document.createElement("a");

      link.href = "#/list";
      link.dataset.page = String(page);
      link.textContent = String(page);

      if (page === this.page) {
        link.setAttribute("aria-current", "page");
      }

      item.append(link);
      list.append(item);
    }

    this.container.replaceChildren(list);
  }
}
