import { fetchHandler } from "./fetch_handler.js";
const BASE_URL = "https://fakestoreapi.com";

export const productsRepository = {
  async fetchAll() {
    return fetchHandler(`${BASE_URL}/products`);
  },
  async fetchById(id) {
    return fetchHandler(`${BASE_URL}/products/${id}`);
  },
  async create(body) {
    return fetchHandler(`${BASE_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  },
  async delete(id) {
    return fetchHandler(`${BASE_URL}/products/${id}`, { method: "DELETE" });
  },
};
