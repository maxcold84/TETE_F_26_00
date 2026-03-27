export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  price: number;
  description: string;
  size: string;
  tags: string[];
  image: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type View = 'home' | 'shop' | 'product' | 'checkout';
