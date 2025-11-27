export interface Product {
  productId: number;
  productName?: string | null;
  description?: string | null;
  price?: number | null;
  stock?: number | null;
  sellerId?: number | null;
}
