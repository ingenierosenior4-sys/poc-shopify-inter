import { useEffect, useState } from "react";
import { ProductService } from "../services/product-service";
import { Product } from "app/models/product";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        const data = await ProductService.getProducts();
        setProducts(data);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setError("Error cargando productos");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "5px" }}>
      <h1>Productos</h1>

      {products.length === 0 ? (
        <p>No hay productos disponibles.</p>
      ) : (
        <s-section padding="none">
          <s-table>
            <s-table-header-row>
              <s-table-header>ID</s-table-header>
              <s-table-header>Título</s-table-header>
              <s-table-header>Descripción</s-table-header>
              <s-table-header>Categoría</s-table-header>
              <s-table-header format="numeric">Precio</s-table-header>
            </s-table-header-row>

            <s-table-body>
              {products.map((p) => (
                <s-table-row key={p.id}>
                  <s-table-cell>{p.id}</s-table-cell>
                  <s-table-cell>{p.title}</s-table-cell>
                  <s-table-cell>{p.description}</s-table-cell>
                  <s-table-cell>{p.category ?? "-"}</s-table-cell>
                  <s-table-cell>{p.price.toFixed(2)}</s-table-cell>
                </s-table-row>
              ))}
            </s-table-body>
          </s-table>
        </s-section>
      )}
    </div>
  );
}
