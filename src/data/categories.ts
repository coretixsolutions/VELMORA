export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
};

export const categories: Category[] = [
  { slug: "furniture", name: "Furniture", description: "Pieces shaped for living.", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80" },
  { slug: "lighting", name: "Lighting", description: "Warmth, directed.", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=80" },
  { slug: "decor", name: "Decor", description: "Objects with presence.", image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=900&q=80" },
  { slug: "textiles", name: "Textiles", description: "Softness, layered.", image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=900&q=80" },
  { slug: "tableware", name: "Tableware", description: "The ritual of the table.", image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900&q=80" },
  { slug: "kitchen", name: "Kitchen", description: "Considered tools.", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80" },
  { slug: "bedroom", name: "Bedroom", description: "Rest, refined.", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&q=80" },
  { slug: "outdoor", name: "Outdoor", description: "Living beyond walls.", image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&q=80" },
];
