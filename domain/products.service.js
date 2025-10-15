import { productsRepository } from "../infrastructure/products.repository.js";

export const productsService = {
  async getAll() {
    return productsRepository.fetchAll();
  },

  async getById(id) {
    return productsRepository.fetchById(id);
  },

  async create({ title, price, category }) {
    const body = { title, price: Number(price), category };
    return productsRepository.create(body);
  },

  async remove(id) {
    return productsRepository.delete(id);
  },
};
