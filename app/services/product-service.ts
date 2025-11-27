import type { Product } from "../models/product";

const API_BASE_URL = "https://tu-api.com/api"; // cambia esto

export const ProductService = {
  /**
   * Obtener listado de productos
   */
  async getProducts(): Promise<Product[]> {
    const response = await fetch(`${API_BASE_URL}/products`);

    if (!response.ok) {
      throw new Error("Error al obtener productos");
    }

    return response.json();
  },

  /**
   * Obtener un producto por ID
   */
  async getProductById(id: number): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);

    if (!response.ok) {
      throw new Error("Producto no encontrado");
    }

    return response.json();
  },

  /**
   * Crear producto
   */
  async createProduct(product: Product): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });

    if (!response.ok) {
      throw new Error("Error al crear producto");
    }

    return response.json();
  },

  /**
   * Actualizar producto
   */
  async updateProduct(id: number, product: Product): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });

    if (!response.ok) {
      throw new Error("Error al actualizar producto");
    }

    return response.json();
  },

  /**
   * Eliminar producto
   */
  async deleteProduct(id: number): Promise<boolean> {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Error al eliminar producto");
    }

    return true;
  },
};
