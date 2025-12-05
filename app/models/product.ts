export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category?: number | null;
  image?: string | null;
  rating: Rating;
}

export interface Rating {
  rate: number;
  count: number;
}
