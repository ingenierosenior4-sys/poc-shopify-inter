import { useLoaderData } from "react-router";
import { type LoaderFunctionArgs } from "react-router";
import { json } from "@remix-run/node";
import { ProductService } from "../services/product-service";

// Loader que se ejecuta en el servidor
export async function loader(args: LoaderFunctionArgs) {
  const products = await ProductService.getProducts();
  return json(products);
}

export default function ProductsPage() {
  const products = useLoaderData<typeof loader>();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Productos</h1>

      {products.length === 0 ? (
        <p>No hay productos disponibles.</p>
      ) : (
        <ul>
          {products.map((p) => (
            <li key={p.productId}>
              <strong>{p.productName}</strong> <br />
              {p.description} <br />
              Precio: ${p.price} <br />
              Stock: {p.stock}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
