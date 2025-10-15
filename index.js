import { parseArgs, isValidId, logError } from "./shared/helpers.js";
import { productsController } from "./application/products.controller.js";

(async function main() {
  const { method, resource, id, args } = parseArgs(process.argv);

  if (!method || !resource) return logError("Faltan argumentos.");
  if (resource !== "products")
    return logError("Recurso no soportado (solo 'products').");

  try {
    if (method === "GET" && !id) {
      return await productsController.list();
    }

    if (method === "GET" && id) {
      if (!isValidId(id)) return logError("El id debe ser entero positivo.");
      return await productsController.getOne(id);
    }

    if (method === "POST") {
      const [title, price, category] = args;
      return await productsController.create(title, price, category);
    }

    if (method === "DELETE" && id) {
      if (!isValidId(id)) return logError("El id debe ser entero positivo.");
      return await productsController.remove(id);
    }

    logError("Comando no reconocido.");
  } catch (err) {
    logError("Ocurrió un error:", err.message);
  }
})();
