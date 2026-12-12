
import { api } from "../api/http.js";

const CACHE_PREFIX = "it-school-api-v1:";
const CACHE_TTL = 60 * 1000;

export class ItemService {
  constructor() {
    this.pendingRequests = new Map();
  }

  readCache(path) {
    try {
      const raw = window.localStorage.getItem(
        CACHE_PREFIX + path
      );

      if (!raw) return null;

      const entry = JSON.parse(raw);

      if (entry.expiresAt > Date.now()) {
        return entry.data;
      }

      window.localStorage.removeItem(CACHE_PREFIX + path);
    } catch (error) {
      console.warn("Cache read failed:", error);
    }

    return null;
  }

  writeCache(path, data) {
    try {
      window.localStorage.setItem(
        CACHE_PREFIX + path,
        JSON.stringify({
          data,
          expiresAt: Date.now() + CACHE_TTL
        })
      );
    } catch (error) {
      console.warn("Cache write failed:", error);
    }
  }

  clearCache(paths) {
    for (const path of paths) {
      try {
        window.localStorage.removeItem(CACHE_PREFIX + path);
      } catch (error) {
        console.warn("Cache cleanup failed:", error);
      }
    }
  }

  async getCached(path) {
    const cached = this.readCache(path);

    if (cached !== null) {
      return cached;
    }

    if (this.pendingRequests.has(path)) {
      return this.pendingRequests.get(path);
    }

    const request = api.get(path)
      .then(({ data }) => {
        this.writeCache(path, data);
        return data;
      })
      .finally(() => {
        this.pendingRequests.delete(path);
      });

    this.pendingRequests.set(path, request);

    return request;
  }

  async getItems() {
    return this.getCached("/topic5/courses");
  }

  async getItem(id) {
    return this.getCached(
      `/topic5/courses/${encodeURIComponent(id)}`
    );
  }

  async getCategories() {
    return this.getCached("/topic5/categories");
  }

  async getInstructors() {
    return this.getCached("/topic5/instructors");
  }

  async getReviews() {
    return this.getCached("/topic5/reviews");
  }

  async createEnrollment(enrollment) {
    const { data } = await api.post(
      "/topic5/enrollments",
      enrollment
    );

    return data;
  }

  async updateLikes(id, likes) {
    const { data } = await api.patch(
      `/topic5/courses/${encodeURIComponent(id)}`,
      { likes }
    );

    this.clearCache([
      "/topic5/courses",
      `/topic5/courses/${encodeURIComponent(id)}`
    ]);

    return data;
  }
}