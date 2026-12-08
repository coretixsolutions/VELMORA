

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  compareAt?: number;
  description: string;
  story: string;
  materials: string[];
  dimensions: string;
  images: string[];
  variants?: { name: string; options: string[] };
  featured?: boolean;
  new?: boolean;
  inStock: boolean;
};

const img = (id: string, w = 900) => `https://images.unsplash.com/${id}?w=${w}&q=80`;

export const products: Product[] = [
  { slug: "aurora-lamp", name: "Aurora Lamp", category: "lighting", price: 129, description: "A sculpted brass lamp with a linen shade, casting a warm, considered glow.", story: "Designed to soften a room without commanding it.", materials: ["Brass", "Linen", "Marble base"], dimensions: "H 42cm · Ø 28cm", images: [img("photo-1507473885765-e6ed057f782c"), img("photo-1513506003901-1e6a229e2d15")], variants: { name: "Finish", options: ["Brass", "Blackened"] }, featured: true, new: true, inStock: true },
  { slug: "velmora-chair", name: "Velmora Chair", category: "furniture", price: 349, compareAt: 420, description: "Solid oak frame with a woven seat — quiet comfort for daily life.", story: "Built to age gracefully, not to shout.", materials: ["Solid oak", "Paper cord"], dimensions: "W 46 · D 52 · H 80cm", images: [img("photo-1503602642458-232111445657"), img("photo-1618220179428-22790b461013")], variants: { name: "Wood", options: ["Natural", "Smoked"] }, featured: true, inStock: true },
  { slug: "stone-vase", name: "Stone Vase", category: "decor", price: 79, description: "Hand-thrown ceramic with a matte, stone-like finish.", story: "Imperfect by intention.", materials: ["Stoneware", "Matte glaze"], dimensions: "H 22cm · Ø 14cm", images: [img("photo-1581783898377-1c85bf937427"), img("photo-1618220179428-22790b461013")], featured: true, inStock: true },
  { slug: "linen-throw", name: "Linen Throw", category: "textiles", price: 95, description: "Stonewashed Belgian linen, breathable and soft.", story: "For the end of the day.", materials: ["100% Belgian linen"], dimensions: "140 × 200cm", images: [img("photo-1600166898405-da9535204843"), img("photo-1616486338812-3dadae4b4ace")], variants: { name: "Colour", options: ["Ivory", "Sage", "Charcoal"] }, inStock: true },
  { slug: "oak-dining-table", name: "Oak Dining Table", category: "furniture", price: 1290, description: "A generous solid oak table, built for gatherings.", story: "The centre of the home.", materials: ["Solid oak", "Natural oil"], dimensions: "L 200 · W 90 · H 75cm", images: [img("photo-1617806118233-18e1de247200"), img("photo-1533090161767-e6ffed986c88")], featured: true, inStock: true },
  { slug: "arc-floor-lamp", name: "Arc Floor Lamp", category: "lighting", price: 279, description: "A sweeping arc in brushed brass with a marble base.", story: "Light that reaches.", materials: ["Brass", "Marble", "Linen"], dimensions: "H 190cm", images: [img("photo-1505693314120-0d443867891c"), img("photo-1540932239986-30128078f3c5")], inStock: true },
  { slug: "ceramic-bowl-set", name: "Ceramic Bowl Set", category: "tableware", price: 68, description: "A set of four hand-glazed nesting bowls.", story: "Made for sharing.", materials: ["Stoneware"], dimensions: "Set of 4", images: [img("photo-1578500494198-246f612d3b3d"), img("photo-1556909114-f6e7ad7d3136")], inStock: true },
  { slug: "walnut-sideboard", name: "Walnut Sideboard", category: "furniture", price: 1890, description: "Low, long and quiet — walnut with brass pulls.", story: "Storage that disappears.", materials: ["Walnut", "Brass"], dimensions: "L 180 · D 45 · H 70cm", images: [img("photo-1598300042247-d088f8ab3a91"), img("photo-1616594039964-ae9021a400a0")], inStock: true },
  { slug: "linen-duvet", name: "Linen Duvet Cover", category: "bedroom", price: 189, description: "Breathable stonewashed linen for deeper rest.", story: "Sleep, considered.", materials: ["100% Linen"], dimensions: "Queen / King", images: [img("photo-1505693416388-ac5ce068fe85"), img("photo-1617325247661-675ab4b64ae2")], variants: { name: "Size", options: ["Queen", "King"] }, inStock: true },
  { slug: "terracotta-planter", name: "Terracotta Planter", category: "decor", price: 46, description: "Hand-finished terracotta with drainage.", story: "For living things.", materials: ["Terracotta"], dimensions: "Ø 24cm", images: [img("photo-1485955900006-10f4d324d411"), img("photo-1600210492493-0946911123ea")], inStock: true },
  { slug: "brass-candleholder", name: "Brass Candleholder", category: "decor", price: 39, description: "A single taper holder in solid brass.", story: "Light, slowed.", materials: ["Solid brass"], dimensions: "H 12cm", images: [img("photo-1603006905003-be475563bc59"), img("photo-1507473885765-e6ed057f782c")], inStock: true },
  { slug: "oak-stool", name: "Oak Stool", category: "furniture", price: 159, description: "Compact, stackable, solid oak.", story: "Small, useful, beautiful.", materials: ["Solid oak"], dimensions: "H 45cm", images: [img("photo-1503602642458-232111445657"), img("photo-1600210492493-0946911123ea")], inStock: true },
  { slug: "pendant-light", name: "Pendant Light", category: "lighting", price: 199, description: "Opal glass pendant with a brass canopy.", story: "A soft centre.", materials: ["Opal glass", "Brass"], dimensions: "Ø 20cm", images: [img("photo-1524484485831-a92ffc0de03f"), img("photo-1507473885765-e6ed057f782c")], inStock: true },
  { slug: "wool-rug", name: "Wool Rug", category: "textiles", price: 420, description: "Hand-tufted New Zealand wool.", story: "Grounded.", materials: ["Wool"], dimensions: "170 × 240cm", images: [img("photo-1600166898405-da9535204843"), img("photo-1616486338812-3dadae4b4ace")], inStock: true },
  { slug: "ceramic-mug-set", name: "Ceramic Mug Set", category: "kitchen", price: 44, description: "Four stoneware mugs, each slightly different.", story: "Morning, held.", materials: ["Stoneware"], dimensions: "Set of 4", images: [img("photo-1556909114-f6e7ad7d3136"), img("photo-1517256064527-09c73fc73e38")], inStock: true },
  { slug: "oak-bench", name: "Oak Bench", category: "outdoor", price: 389, description: "Weather-resistant oiled oak for garden or entry.", story: "Sit a while.", materials: ["Oiled oak"], dimensions: "L 120cm", images: [img("photo-1600210492493-0946911123ea"), img("photo-1600585154340-be6161a56a0c")], inStock: true },
  { slug: "glass-vase", name: "Glass Vase", category: "decor", price: 58, description: "Mouth-blown recycled glass.", story: "Light through colour.", materials: ["Recycled glass"], dimensions: "H 26cm", images: [img("photo-1581783898377-1c85bf937427"), img("photo-1618220179428-22790b461013")], inStock: true },
  { slug: "bedside-table", name: "Bedside Table", category: "bedroom", price: 249, description: "Compact oak bedside with a single drawer.", story: "Within reach.", materials: ["Solid oak", "Brass pull"], dimensions: "W 40 · D 35 · H 55cm", images: [img("photo-1505693416388-ac5ce068fe85"), img("photo-1617325247661-675ab4b64ae2")], inStock: true },
  { slug: "dinner-plate-set", name: "Dinner Plate Set", category: "tableware", price: 92, description: "Six stoneware plates with a soft rim.", story: "Every meal, considered.", materials: ["Stoneware"], dimensions: "Set of 6", images: [img("photo-1578500494198-246f612d3b3d"), img("photo-1556909114-f6e7ad7d3136")], inStock: true },
  { slug: "wall-mirror", name: "Wall Mirror", category: "decor", price: 219, description: "Arched mirror with a thin brass frame.", story: "A second window.", materials: ["Glass", "Brass"], dimensions: "H 90 · W 60cm", images: [img("photo-1618220179428-22790b461013"), img("photo-1581783898377-1c85bf937427")], inStock: true },
  { slug: "sofa", name: "Linen Sofa", category: "furniture", price: 2490, description: "Deep, low and generous — stonewashed linen.", story: "Stay longer.", materials: ["Linen", "Solid wood", "Feather fill"], dimensions: "L 220 · D 95 · H 78cm", images: [img("photo-1555041469-a586c61ea9bc"), img("photo-1618220179428-22790b461013")], featured: true, inStock: true },
  { slug: "table-lamp", name: "Table Lamp", category: "lighting", price: 149, description: "Ceramic base, linen shade.", story: "A quiet corner.", materials: ["Ceramic", "Linen"], dimensions: "H 48cm", images: [img("photo-1507473885765-e6ed057f782c"), img("photo-1513506003901-1e6a229e2d15")], inStock: true },
  { slug: "throws-pillow", name: "Throw Pillow", category: "textiles", price: 52, description: "Linen pillow with a subtle stripe.", story: "Layered comfort.", materials: ["Linen"], dimensions: "45 × 45cm", images: [img("photo-1600166898405-da9535204843"), img("photo-1616486338812-3dadae4b4ace")], variants: { name: "Colour", options: ["Ivory", "Sage"] }, inStock: true },
  { slug: "cutting-board", name: "Walnut Cutting Board", category: "kitchen", price: 74, description: "End-grain walnut, oiled.", story: "Made to be used.", materials: ["Walnut"], dimensions: "40 × 28cm", images: [img("photo-1556909114-f6e7ad7d3136"), img("photo-1517256064527-09c73fc73e38")], inStock: true },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductsByCategory = (slug: string) => products.filter((p) => p.category === slug);
export const featuredProducts = () => products.filter((p) => p.featured);
export const collections = [
  { slug: "new-arrivals", name: "New Arrivals", description: "The latest considered pieces.", filter: (p: Product) => !!p.new },
  { slug: "living-room", name: "Living Room", description: "Pieces for gathering.", filter: (p: Product) => ["furniture", "lighting", "decor", "textiles"].includes(p.category) },
  { slug: "bedroom", name: "Bedroom", description: "Rest, refined.", filter: (p: Product) => p.category === "bedroom" },
  { slug: "table", name: "The Table", description: "Ritual and gathering.", filter: (p: Product) => ["tableware", "kitchen"].includes(p.category) },
];
export const getCollectionProducts = (slug: string) => {
  const c = collections.find((x) => x.slug === slug);
  return c ? products.filter(c.filter) : [];
};
