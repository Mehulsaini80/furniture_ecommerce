/**
 * products.js
 * Central product data store for Luxe Furniture Store
 * Contains all product information, images, and metadata
 */

const products = [
  {
    id: 1,
    name: "Aria Lounge Chair",
    price: 1299,
    originalPrice: 1599,
    category: "chair",
    shortDescription: "Sculpted curves meet cloud-like comfort.",
    description: "The Aria Lounge Chair redefines relaxation with its hand-crafted walnut frame and premium boucle upholstery. Inspired by mid-century modern aesthetics with a contemporary twist, each chair is individually finished by skilled artisans. The ergonomic seat depth and lumbar curve ensure hours of comfortable seating.",
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80&sat=-50",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80&sat=-30",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80&sat=-20",
    ],
    rating: 4.8,
    reviewCount: 124,
    dimensions: { width: "76cm", depth: "82cm", height: "85cm" },
    material: "Solid Walnut, Boucle Fabric",
    colors: ["#E8DED2", "#6B5B4E", "#2C3E50", "#8B7355"],
    colorNames: ["Cream Boucle", "Mocha", "Navy", "Tan"],
    badge: "Bestseller",
    featured: true,
    inStock: true,
    tags: ["lounge", "mid-century", "walnut"]
  },
  {
    id: 2,
    name: "Oslo Sectional Sofa",
    price: 3499,
    originalPrice: 4199,
    category: "sofa",
    shortDescription: "Modular luxury for every living space.",
    description: "The Oslo Sectional is a masterpiece of modular design. Each component connects seamlessly, allowing you to configure your perfect seating arrangement. Premium top-grain leather over high-density foam creates a seating experience that only improves with age. The solid oak legs are hand-finished to a satin sheen.",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80&hue=30",
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80&sat=-20",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80&sat=-30",
    ],
    rating: 4.9,
    reviewCount: 89,
    dimensions: { width: "320cm", depth: "180cm", height: "78cm" },
    material: "Top-Grain Leather, Solid Oak",
    colors: ["#D4C5B0", "#8B6914", "#1A1A2E", "#4A4A4A"],
    colorNames: ["Sand", "Cognac", "Midnight", "Slate"],
    badge: "New",
    featured: true,
    inStock: true,
    tags: ["modular", "leather", "sectional"]
  },
  {
    id: 3,
    name: "Zen Platform Bed",
    price: 2199,
    originalPrice: 2699,
    category: "bed",
    shortDescription: "Sleep elevated. Wake inspired.",
    description: "The Zen Platform Bed channels Japanese minimalism into a statement piece that anchors any bedroom. The floating design creates a sense of lightness, while the solid white oak frame provides decades of durability. The upholstered headboard in premium linen adds warmth and acoustic softness to your sanctuary.",
    images: [
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=80",
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&q=80&sat=-40",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80&sat=-20",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=80&sat=-30",
    ],
    rating: 4.7,
    reviewCount: 203,
    dimensions: { width: "180cm", depth: "210cm", height: "90cm" },
    material: "White Oak, Belgian Linen",
    colors: ["#F5F0E8", "#C9B99A", "#3D3D3D", "#7A6652"],
    colorNames: ["White Linen", "Natural", "Charcoal", "Walnut"],
    badge: "Top Rated",
    featured: true,
    inStock: true,
    tags: ["platform", "minimalist", "oak"]
  },
  {
    id: 4,
    name: "Studio Dining Table",
    price: 1799,
    originalPrice: null,
    category: "table",
    shortDescription: "Where conversations are crafted.",
    description: "The Studio Dining Table is an architectural statement. The live-edge walnut top celebrates the natural beauty of the wood, with each piece being completely unique. The powder-coated steel hairpin base provides industrial contrast while maintaining structural elegance. Seats 6-8 comfortably.",
    images: [
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=600&q=80",
      "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=600&q=80",
      "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&q=80",
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=600&q=80&sat=-30",
      "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=600&q=80&sat=-20",
      "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&q=80&sat=-40",
    ],
    rating: 4.6,
    reviewCount: 67,
    dimensions: { width: "220cm", depth: "90cm", height: "75cm" },
    material: "Live-Edge Walnut, Powder-Coated Steel",
    colors: ["#5C4033", "#2C2C2C", "#8B7355"],
    colorNames: ["Walnut Natural", "Ebony", "Tan Walnut"],
    badge: null,
    featured: true,
    inStock: true,
    tags: ["live-edge", "dining", "industrial"]
  },
  {
    id: 5,
    name: "Nordic Wardrobe",
    price: 2899,
    originalPrice: 3299,
    category: "wardrobe",
    shortDescription: "Organized living, beautifully crafted.",
    description: "The Nordic Wardrobe brings Scandinavian functional design to your bedroom. The interior is thoughtfully organized with adjustable shelving, dedicated hanging space, and soft-close drawers. The exterior matte finish and recessed brass handles create a seamless, gallery-like appearance.",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
      "https://images.unsplash.com/photo-1594040226829-7f251ab46d80?w=600&q=80",
      "https://images.unsplash.com/photo-1595514535215-9a4e1f7e5a5e?w=600&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&sat=-30",
      "https://images.unsplash.com/photo-1594040226829-7f251ab46d80?w=600&q=80&sat=-20",
      "https://images.unsplash.com/photo-1595514535215-9a4e1f7e5a5e?w=600&q=80&sat=-40",
    ],
    rating: 4.5,
    reviewCount: 142,
    dimensions: { width: "180cm", depth: "60cm", height: "220cm" },
    material: "Solid Birch, Brass Hardware",
    colors: ["#FFFFFF", "#F5F0E8", "#3D3D3D", "#8B7355"],
    colorNames: ["Pure White", "Warm White", "Matte Black", "Oak"],
    badge: "Sale",
    featured: false,
    inStock: true,
    tags: ["storage", "scandinavian", "bedroom"]
  },
  {
    id: 6,
    name: "Ember Side Table",
    price: 449,
    originalPrice: null,
    category: "table",
    shortDescription: "Small in size, big in character.",
    description: "The Ember Side Table is proof that great design needs no grand scale. Crafted from a single piece of travertine stone, the naturally occurring veins and patterns make each table a one-of-a-kind artwork. The brushed brass base adds warmth and a touch of glamour to any corner.",
    images: [
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&q=80",
      "https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=600&q=80",
      "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=600&q=80",
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&q=80&sat=-30",
      "https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=600&q=80&sat=-20",
      "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=600&q=80&sat=-40",
    ],
    rating: 4.9,
    reviewCount: 58,
    dimensions: { width: "45cm", depth: "45cm", height: "55cm" },
    material: "Travertine Stone, Brushed Brass",
    colors: ["#D4C5A9", "#A89880", "#E8E0D5"],
    colorNames: ["Classic Travertine", "Dark Travertine", "Light Travertine"],
    badge: "New",
    featured: true,
    inStock: true,
    tags: ["stone", "brass", "accent"]
  },
  {
    id: 7,
    name: "Loft Bookshelf",
    price: 1199,
    originalPrice: 1399,
    category: "table",
    shortDescription: "Display your world with intention.",
    description: "The Loft Bookshelf transforms storage into sculpture. The asymmetric compartments create a dynamic visual rhythm, while the combination of open shelves and closed cabinets offers flexible organization. The matte black steel frame and natural oak shelves create a striking industrial-natural contrast.",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80&crop=top",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
      "https://images.unsplash.com/photo-1616627451515-cbc80e5ece13?w=600&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80&sat=-30",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&sat=-20",
      "https://images.unsplash.com/photo-1616627451515-cbc80e5ece13?w=600&q=80&sat=-40",
    ],
    rating: 4.4,
    reviewCount: 91,
    dimensions: { width: "120cm", depth: "35cm", height: "200cm" },
    material: "Solid Oak, Matte Black Steel",
    colors: ["#5C4033", "#2C2C2C"],
    colorNames: ["Oak + Black", "Ebony + Black"],
    badge: "Sale",
    featured: false,
    inStock: true,
    tags: ["storage", "industrial", "display"]
  },
  {
    id: 8,
    name: "Haven Accent Chair",
    price: 899,
    originalPrice: 1099,
    category: "chair",
    shortDescription: "Your favourite reading corner awaits.",
    description: "The Haven Accent Chair is designed for those long Sunday mornings with a book and good coffee. The deep bucket seat wraps around you in premium velvet, while the solid brass swivel base allows you to turn effortlessly. The high back provides full neck and head support for ultimate relaxation.",
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80&sat=-30",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80&sat=-20",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80&sat=-40",
    ],
    rating: 4.7,
    reviewCount: 176,
    dimensions: { width: "72cm", depth: "75cm", height: "100cm" },
    material: "Velvet Fabric, Solid Brass",
    colors: ["#2E5B4A", "#5C3D6E", "#B8860B", "#1A1A2E"],
    colorNames: ["Forest Green", "Royal Purple", "Gold Ochre", "Midnight"],
    badge: "Bestseller",
    featured: true,
    inStock: true,
    tags: ["accent", "velvet", "swivel"]
  }
];

// Helper functions
function getProductById(id) {
  return products.find(p => p.id === parseInt(id));
}

function getProductsByCategory(category) {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
}

function getFeaturedProducts() {
  return products.filter(p => p.featured);
}

function searchProducts(query) {
  const q = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.tags.some(t => t.includes(q))
  );
}

function sortProducts(arr, sortBy) {
  const copy = [...arr];
  switch (sortBy) {
    case 'price-asc': return copy.sort((a, b) => a.price - b.price);
    case 'price-desc': return copy.sort((a, b) => b.price - a.price);
    case 'rating': return copy.sort((a, b) => b.rating - a.rating);
    case 'name': return copy.sort((a, b) => a.name.localeCompare(b.name));
    default: return copy;
  }
}
