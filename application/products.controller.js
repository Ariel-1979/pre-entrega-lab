import { productsService } from "../domain/products.service.js";
import { logError, logInfo } from "../shared/helpers.js";

export const productsController = {
  async list() {
    const data = await productsService.getAll();
    logInfo("Lista de productos:", data);
  },

  async getOne(id) {
    const data = await productsService.getById(id);
    logInfo("Producto encontrado:", data);
  },

  async create(title, price, category) {
    if (!title || !price || !category)
      return logError('Uso: POST products "Título" precio categoría');
    if (Number.isNaN(Number(price)))
      return logError("El precio debe ser numérico.");

    const created = await productsService.create({ title, price, category });
    logInfo("Producto creado:", created);
  },

  async remove(id) {
    const deleted = await productsService.remove(id);
    logInfo("Producto eliminado:", deleted);
  },
};
