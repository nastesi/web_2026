
export class HashRouter {
  constructor({ defaultPath = "/list", onChange }) {
    this.defaultPath = defaultPath;
    this.onChange = onChange;

    this.handleChange = () => {
      this.onChange(this.getRoute());
    };
  }

  getRoute() {
    const hash = window.location.hash.slice(1);
    const separator = hash.indexOf("?");

    const path = separator === -1
      ? hash
      : hash.slice(0, separator);

    const query = separator === -1
      ? ""
      : hash.slice(separator + 1);

    const itemMatch = /^\/item\/([1-9]\d*)$/.exec(path);

    if (itemMatch) {
      return {
        type: "item",
        id: itemMatch[1]
      };
    }

    if (path === "/list") {
      return {
        type: "list",
        params: new window.URLSearchParams(query)
      };
    }

    return { type: "not-found" };
  }

  start() {
    if (!window.location.hash) {
      const url =
        window.location.pathname +
        window.location.search +
        "#" +
        this.defaultPath;

      window.history.replaceState(null, "", url);
    }

    window.addEventListener("hashchange", this.handleChange);
    this.handleChange();
  }

  goList(params = new window.URLSearchParams()) {
    const query = params.toString();

    const nextHash = query
      ? `#/list?${query}`
      : "#/list";

    if (window.location.hash === nextHash) {
      this.handleChange();
    } else {
      window.location.hash = nextHash;
    }
  }
}
