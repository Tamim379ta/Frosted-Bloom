import data from "@/data/cakes.json";

export type Topping = "berries" | "flowers" | "sprinkles" | "chocolate" | "lemon" | "none";

export type CakeLook = {
  tiers: 1 | 2 | 3;
  sponge: string;
  frosting: string;
  drip?: string;
  topping: Topping;
};

export type Cake = {
  id: string;
  name: string;
  category: string;
  price: number;
  serves: string;
  badge?: string;
  description: string;
  look: CakeLook;
};

export type Category = {
  id: string;
  name: string;
  blurb: string;
};

export function getCakes(): Cake[] {
  return data.cakes as Cake[];
}

export function getCategories(): Category[] {
  return data.categories;
}

export function formatPrice(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`;
}
