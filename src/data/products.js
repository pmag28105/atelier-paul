export const products = [
  // KING-SIZE BEDS
  {
    id: "bed-oslo-king",
    name: "Oslo Solid White Oak King Bed",
    category: "bedroom",
    price: 2695,
    originalPrice: 3195,
    rating: 4.9,
    reviews: 118,
    inStock: true,
    featured: true,
    bestseller: true,
    dimensions: "82 W × 88 D × 42 H in",
    description:
      "Handcrafted from kiln-dried solid white oak with a warm satin finish. Architectural lines, tapered legs, and a generous headboard make this the centerpiece of a tranquil primary suite.",
    image:
      "https://images.pexels.com/photos/6217586/pexels-photo-6217586.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/6217586/pexels-photo-6217586.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/3184284/pexels-photo-3184284.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["Standard", "Large"],
    features: [
      "Kiln-dried solid white oak structural frame",
      "Warm satin finish, low-VOC oils",
      "Complimentary white-glove in-room assembly",
      "10-year structural craftsmanship warranty",
      "Made in our North Carolina workshop",
    ],
    specifications: {
      Dimensions: "82 W × 88 D × 42 H in",
      Warranty: "10 Years",
      Delivery: "Free White-Glove",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "White Oak", hex: "#D2C7B8" },
      { name: "Walnut", hex: "#5C4033" },
      { name: "Satin Espresso", hex: "#3D332A" },
    ],
  },
  {
    id: "bed-sienna-king",
    name: "Sienna Bouclé King Bed",
    category: "bedroom",
    price: 2995,
    originalPrice: 3495,
    rating: 4.8,
    reviews: 94,
    inStock: true,
    featured: true,
    dimensions: "84 W × 89 D × 46 H in",
    description:
      "Deep channel-tufted headboard upholstered in tactile bouclé fabric, resting on a solid hardwood frame. Inviting, textural, and soft to the touch.",
    image:
      "https://images.pexels.com/photos/7229250/pexels-photo-7229250.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/7229250/pexels-photo-7229250.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/3590682/pexels-photo-3590682.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["Standard", "Large"],
    features: [
      "Solid kiln-dried hardwood frame",
      "Channel-tufted bouclé upholstery",
      "Removable slipcover option",
      "Complimentary white-glove assembly",
      "10-year structural warranty",
    ],
    specifications: {
      Dimensions: "84 W × 89 D × 46 H in",
      Warranty: "10 Years",
      Delivery: "Free White-Glove",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "Oatmeal Bouclé", hex: "#E6DFD5" },
      { name: "Sandstone", hex: "#EBE2D4" },
      { name: "Alabaster", hex: "#F5EFE6" },
    ],
  },
  {
    id: "bed-voss-king",
    name: "Voss Walnut Platform King Bed",
    category: "bedroom",
    price: 2395,
    rating: 4.7,
    reviews: 67,
    inStock: true,
    dimensions: "81 W × 87 D × 40 H in",
    description:
      "Low-profile walnut platform with clean mitered joinery and no box spring required. Minimalist, grounded, and ready to sleep.",
    image:
      "https://images.pexels.com/photos/5869987/pexels-photo-5869987.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/5869987/pexels-photo-5869987.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/2105935/pexels-photo-2105935.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["Standard", "Large"],
    features: [
      "Solid walnut platform frame",
      "Mitered corner joinery",
      "No box spring needed",
      "White-glove delivery available",
      "Lifetime structural warranty",
    ],
    specifications: {
      Dimensions: "81 W × 87 D × 40 H in",
      Warranty: "Lifetime",
      Delivery: "White-Glove Available",
      Origin: "Made in North Carolina",
    },
    colors: [{ name: "Walnut", hex: "#5C4033" }],
  },
  // MODULAR SOFAS
  {
    id: "sofa-ember-sofa",
    name: "Ember Three-Seat Sofa",
    category: "living-room",
    price: 3495,
    originalPrice: 4195,
    rating: 4.9,
    reviews: 142,
    inStock: true,
    featured: true,
    bestseller: true,
    dimensions: "90 W × 38 D × 32 H in",
    description:
      "Deep-seated modular sofa with loose back cushions and performance linen upholstery. Built for lounging, styled for entertaining.",
    image:
      "https://images.pexels.com/photos/2802283/pexels-photo-2802283.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/2802283/pexels-photo-2802283.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/2764312/pexels-photo-2764312.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["Three-Seat", "Four-Seat"],
    features: [
      "Solid hardwood frame with sinuous springs",
      "Down-blend loose back cushions",
      "Performance linen upholstery",
      "Modular sectional compatible",
      "White-glove assembly included",
    ],
    specifications: {
      Dimensions: "90 W × 38 D × 32 H in",
      Warranty: "10 Years",
      Delivery: "Free White-Glove",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "Oatmeal Linen", hex: "#E6DFD5" },
      { name: "Sandstone", hex: "#EBE2D4" },
      { name: "Alabaster", hex: "#F5EFE6" },
    ],
  },
  {
    id: "sofa-marble-sofa",
    name: "Marble Chaise Sectional",
    category: "living-room",
    price: 4895,
    rating: 4.8,
    reviews: 86,
    inStock: true,
    featured: true,
    dimensions: "118 W × 76 D × 34 H in",
    description:
      "Reversible chaise sectional with deep seating and crisp architectural lines. Chaise mounts on either side.",
    image:
      "https://images.pexels.com/photos/1645769/pexels-photo-1645769.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/1645769/pexels-photo-1645769.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/1645773/pexels-photo-1645773.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["Left Chaise", "Right Chaise"],
    features: [
      "Reversible chaise mount",
      "Down-blend seat and back cushions",
      "Performance linen upholstery",
      "Solid hardwood frame",
      "White-glove delivery available",
    ],
    specifications: {
      Dimensions: "118 W × 76 D × 34 H in",
      Warranty: "10 Years",
      Delivery: "White-Glove Available",
      Origin: "Made in North Carolina",
    },
    colors: [{ name: "Oatmeal Linen", hex: "#E6DFD5" }],
  },
  {
    id: "sofa-cedar-loveseat",
    name: "Cedar Armchair",
    category: "living-room",
    price: 1495,
    rating: 4.7,
    reviews: 51,
    inStock: true,
    dimensions: "34 W × 38 D × 32 H in",
    description:
      "Single-seat armchair with rolled arms and a deep seat. Ideal for reading corners and small living rooms.",
    image:
      "https://images.pexels.com/photos/4805187/pexels-photo-4805187.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/4805187/pexels-photo-4805187.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/4805188/pexels-photo-4805188.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["Standard"],
    features: [
      "Solid hardwood frame",
      "Rolled arm silhouette",
      "Down-blend seat cushion",
      "Performance linen upholstery",
    ],
    specifications: {
      Dimensions: "34 W × 38 D × 32 H in",
      Warranty: "10 Years",
      Delivery: "Free White-Glove",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "Oatmeal Linen", hex: "#E6DFD5" },
      { name: "Alabaster", hex: "#F5EFE6" },
    ],
  },
  // DINING & COFFEE TABLES
  {
    id: "table-olive-dining",
    name: "Olive Solid Oak Dining Table",
    category: "dining-tables",
    price: 3195,
    originalPrice: 3895,
    rating: 4.9,
    reviews: 105,
    inStock: true,
    featured: true,
    bestseller: true,
    dimensions: "72 W × 40 D × 30 H in",
    description:
      "Solid white oak trestle dining table with benches or chairs. Thick tabletop, tapered legs, and a warm satin finish.",
    image:
      "https://images.pexels.com/photos/1645874/pexels-photo-1645874.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/1645874/pexels-photo-1645874.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["60 in", "72 in", "84 in"],
    features: [
      "Solid white oak tabletop",
      "Trestle base with tapered legs",
      "Extension leaves available",
      "Complimentary white-glove assembly",
      "10-year structural warranty",
    ],
    specifications: {
      Dimensions: "72 W × 40 D × 30 H in",
      Warranty: "10 Years",
      Delivery: "Free White-Glove",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "White Oak", hex: "#D2C7B8" },
      { name: "Walnut", hex: "#5C4033" },
    ],
  },
  {
    id: "table-cerulean-coffee",
    name: "Cerulean Marble Coffee Table",
    category: "coffee-tables",
    price: 2195,
    rating: 4.8,
    reviews: 73,
    inStock: true,
    dimensions: "48 W × 26 D × 18 H in",
    description:
      "White marble top set in a brushed brass base with tapered oak legs. Statement centerpiece for any living room.",
    image:
      "https://images.pexels.com/photos/3590682/pexels-photo-3590682.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/3590682/pexels-photo-3590682.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/7229250/pexels-photo-7229250.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["48 in", "60 in"],
    features: [
      "White marble tabletop",
      "Brushed brass base",
      "Tapered solid oak legs",
      "Ready to assemble",
    ],
    specifications: {
      Dimensions: "48 W × 26 D × 18 H in",
      Warranty: "5 Years",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [{ name: "Marble & Brass", hex: "#FFFFFF" }],
  },
  {
    id: "table-saffron-end",
    name: "Saffron End Table",
    category: "coffee-tables",
    price: 795,
    rating: 4.6,
    reviews: 29,
    inStock: true,
    dimensions: "20 W × 20 D × 24 H in",
    description:
      "Square end table in solid walnut with a warm satin finish. Perfect beside a sofa or armchair.",
    image:
      "https://images.pexels.com/photos/6217586/pexels-photo-6217586.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    images: [
      "https://images.pexels.com/photos/6217586/pexels-photo-6217586.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    ],
    sizes: ["Standard"],
    features: [
      "Solid walnut construction",
      "Warm satin finish",
      "Square silhouette",
    ],
    specifications: {
      Dimensions: "20 W × 20 D × 24 H in",
      Warranty: "5 Years",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [{ name: "Walnut", hex: "#5C4033" }],
  },
  // OFFICE STOOLS & DESKS
  {
    id: "desk-cedar-desk",
    name: "Cedar Writing Desk",
    category: "office",
    price: 1895,
    rating: 4.7,
    reviews: 44,
    inStock: true,
    dimensions: "54 W × 24 D × 30 H in",
    description:
      "Compact writing desk with a single drawer and tapered oak legs. Ideal for home offices and quiet corners.",
    image:
      "https://images.pexels.com/photos/5869987/pexels-photo-5869987.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/5869987/pexels-photo-5869987.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/4805187/pexels-photo-4805187.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["54 in", "60 in"],
    features: [
      "Solid oak frame",
      "Single soft-close drawer",
      "Tapered legs",
      "White-glove assembly available",
    ],
    specifications: {
      Dimensions: "54 W × 24 D × 30 H in",
      Warranty: "5 Years",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "White Oak", hex: "#D2C7B8" },
      { name: "Walnut", hex: "#5C4033" },
    ],
  },
  {
    id: "desk-cinder-stool",
    name: "Cinder Bar Stool",
    category: "office",
    price: 595,
    rating: 4.5,
    reviews: 38,
    inStock: true,
    dimensions: "18 W × 18 D × 30 H in",
    description:
      "Solid wood bar stool with a saddle seat and footrest. Counter-height and bar-height available.",
    image:
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/6217586/pexels-photo-6217586.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["Counter Height", "Bar Height"],
    features: [
      "Solid wood seat and legs",
      "Integrated footrest",
      "Counter and bar heights",
    ],
    specifications: {
      Dimensions: "18 W × 18 D × 30 H in",
      Warranty: "5 Years",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "White Oak", hex: "#D2C7B8" },
      { name: "Walnut", hex: "#5C4033" },
    ],
  },
  // LIGHTING
  {
    id: "light-terra-sconce",
    name: "Terra Wall Sconce",
    category: "lighting",
    price: 345,
    rating: 4.7,
    reviews: 61,
    inStock: true,
    dimensions: "8 W × 16 H × 6 D in",
    description:
      "Terracotta ceramic wall sconce with a warm glow. Hand-glazed in our North Carolina studio.",
    image:
      "https://images.pexels.com/photos/5869987/pexels-photo-5869987.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    images: [
      "https://images.pexels.com/photos/5869987/pexels-photo-5869987.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
      "https://images.pexels.com/photos/4805187/pexels-photo-4805187.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    ],
    sizes: ["Small", "Large"],
    features: [
      "Hand-glazed terracotta ceramic",
      "Warm LED glow",
      "Hardwired installation",
      "Made in North Carolina",
    ],
    specifications: {
      Dimensions: "8 W × 16 H × 6 D in",
      Warranty: "2 Years",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "Terracotta", hex: "#9E4A2B" },
      { name: "Alabaster", hex: "#F5EFE6" },
    ],
  },
  {
    id: "light-cedar-pendant",
    name: "Cedar Pendant Light",
    category: "lighting",
    price: 645,
    rating: 4.8,
    reviews: 52,
    inStock: true,
    dimensions: "20 W × 14 H in",
    description:
      "Oak wood pendant with a frosted glass diffuser. Warm, directional light over dining tables and islands.",
    image:
      "https://images.pexels.com/photos/2105935/pexels-photo-2105935.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/2105935/pexels-photo-2105935.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/5869987/pexels-photo-5869987.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["20 in", "24 in"],
    features: [
      "Solid oak shade",
      "Frosted glass diffuser",
      "Adjustable cord length",
      "Hardwired installation",
    ],
    specifications: {
      Dimensions: "20 W × 14 H in",
      Warranty: "2 Years",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "Oak", hex: "#D2C7B8" },
      { name: "Walnut", hex: "#5C4033" },
    ],
  },
  // RUGS & DECOR
  {
    id: "deco-haven-rug",
    name: "Haven Wool Area Rug",
    category: "rugs-decor",
    price: 1295,
    originalPrice: 1595,
    rating: 4.9,
    reviews: 88,
    inStock: true,
    featured: true,
    dimensions: "8' × 10'",
    description:
      "Hand-knotted wool area rug in sandstone and alabaster tones. Soft underfoot, durable for high-traffic areas.",
    image:
      "https://images.pexels.com/photos/2105935/pexels-photo-2105935.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    images: [
      "https://images.pexels.com/photos/2105935/pexels-photo-2105935.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
      "https://images.pexels.com/photos/7229250/pexels-photo-7229250.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    ],
    sizes: ["5' × 8'", "8' × 10'", "9' × 12'"],
    features: [
      "Hand-knotted wool",
      "Sandstone and alabaster tones",
      "Low-pile, durable",
      "Rug pad recommended",
    ],
    specifications: {
      Dimensions: "8' × 10'",
      Warranty: "5 Years",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "Sandstone", hex: "#EBE2D4" },
      { name: "Alabaster", hex: "#F5EFE6" },
    ],
  },
  {
    id: "deco-cinder-vase",
    name: "Cinder Ceramic Vase",
    category: "rugs-decor",
    price: 85,
    rating: 4.6,
    reviews: 24,
    inStock: true,
    dimensions: "10 H × 6 W in",
    description:
      "Hand-thrown ceramic vase with a matte terracotta glaze. Sculptural accent for consoles and shelves.",
    image:
      "https://images.pexels.com/photos/4805187/pexels-photo-4805187.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    images: [
      "https://images.pexels.com/photos/4805187/pexels-photo-4805187.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    ],
    sizes: ["Standard"],
    features: ["Hand-thrown ceramic", "Matte terracotta glaze", "Made in North Carolina"],
    specifications: {
      Dimensions: "10 H × 6 W in",
      Warranty: "1 Year",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [{ name: "Terracotta", hex: "#9E4A2B" }],
  },
  {
    id: "deco-silk-throw",
    name: "Silk Linen Throw Blanket",
    category: "rugs-decor",
    price: 165,
    rating: 4.7,
    reviews: 43,
    inStock: true,
    dimensions: "50 × 60 in",
    description:
      "Lightweight silk-linen throw blanket with a hand-rolled hem. Drape over a sofa or armchair.",
    image:
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    images: [
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
      "https://images.pexels.com/photos/6217586/pexels-photo-6217586.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    ],
    sizes: ["Standard"],
    features: ["Silk-linen blend", "Hand-rolled hem", "Lightweight"],
    specifications: {
      Dimensions: "50 × 60 in",
      Warranty: "1 Year",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "Oatmeal", hex: "#E6DFD5" },
      { name: "Alabaster", hex: "#F5EFE6" },
    ],
  },
  {
    id: "bed-nova-king",
    name: "Nova Canopy King Bed",
    category: "bedroom",
    price: 3895,
    rating: 4.8,
    reviews: 39,
    inStock: true,
    featured: true,
    dimensions: "86 W × 92 D × 84 H in",
    description:
      "Four-poster canopy bed in solid walnut with tapered posts and architectural presence.",
    image:
      "https://images.pexels.com/photos/3590682/pexels-photo-3590682.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/3590682/pexels-photo-3590682.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/7229250/pexels-photo-7229250.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["Standard", "Large"],
    features: [
      "Solid walnut four-poster frame",
      "Tapered canopy posts",
      "White-glove assembly included",
      "10-year structural warranty",
    ],
    specifications: {
      Dimensions: "86 W × 92 D × 84 H in",
      Warranty: "10 Years",
      Delivery: "Free White-Glove",
      Origin: "Made in North Carolina",
    },
    colors: [{ name: "Walnut", hex: "#5C4033" }],
  },
  {
    id: "table-ember-coffee",
    name: "Ember Coffee Table",
    category: "coffee-tables",
    price: 1695,
    rating: 4.7,
    reviews: 57,
    inStock: true,
    dimensions: "44 W × 22 D × 16 H in",
    description:
      "Low solid oak coffee table with a warm satin finish and tapered legs.",
    image:
      "https://images.pexels.com/photos/6217586/pexels-photo-6217586.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    images: [
      "https://images.pexels.com/photos/6217586/pexels-photo-6217586.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
      "https://images.pexels.com/photos/5869987/pexels-photo-5869987.jpeg?auto=compress&cs=tinysrgb&w=900&q=80",
    ],
    sizes: ["44 in", "56 in"],
    features: ["Solid oak construction", "Warm satin finish", "Tapered legs"],
    specifications: {
      Dimensions: "44 W × 22 D × 16 H in",
      Warranty: "5 Years",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "White Oak", hex: "#D2C7B8" },
      { name: "Walnut", hex: "#5C4033" },
    ],
  },
  {
    id: "light-ahora-lamp",
    name: "Ahora Table Lamp",
    category: "lighting",
    price: 285,
    rating: 4.6,
    reviews: 31,
    inStock: true,
    dimensions: "16 W × 24 H in",
    description:
      "Terracotta ceramic base with a linen drum shade. Warm bedside or console lighting.",
    image:
      "https://images.pexels.com/photos/2105935/pexels-photo-2105935.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    images: [
      "https://images.pexels.com/photos/2105935/pexels-photo-2105935.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
      "https://images.pexels.com/photos/4805187/pexels-photo-4805187.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    ],
    sizes: ["Standard", "Large"],
    features: [
      "Hand-glazed terracotta base",
      "Linen drum shade",
      "Table-top ready",
    ],
    specifications: {
      Dimensions: "16 W × 24 H in",
      Warranty: "2 Years",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "Terracotta", hex: "#9E4A2B" },
      { name: "Alabaster", hex: "#F5EFE6" },
    ],
  },
  {
    id: "deco-cedar-mirror",
    name: "Cedar Leaning Mirror",
    category: "rugs-decor",
    price: 495,
    rating: 4.7,
    reviews: 22,
    inStock: true,
    dimensions: "30 W × 66 H in",
    description:
      "Full-length leaning mirror in a solid oak frame. Casual elegance for bedrooms and entryways.",
    image:
      "https://images.pexels.com/photos/4805187/pexels-photo-4805187.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    images: [
      "https://images.pexels.com/photos/4805187/pexels-photo-4805187.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600&q=80",
    ],
    sizes: ["30 × 66 in"],
    features: [
      "Solid oak frame",
      "Full-length beveled mirror",
      "Leaning or wall-mount",
    ],
    specifications: {
      Dimensions: "30 W × 66 H in",
      Warranty: "5 Years",
      Delivery: "Standard Delivery",
      Origin: "Made in North Carolina",
    },
    colors: [
      { name: "White Oak", hex: "#D2C7B8" },
      { name: "Walnut", hex: "#5C4033" },
    ],
  },
]

export const categories = [
  { key: "all", label: "All Products" },
  { key: "bedroom", label: "Beds" },
  { key: "living-room", label: "Sofas & Seating" },
  { key: "dining-tables", label: "Dining & Tables" },
  { key: "coffee-tables", label: "Coffee Tables" },
  { key: "office", label: "Office Stools & Desks" },
  { key: "lighting", label: "Lighting" },
  { key: "rugs-decor", label: "Rugs & Decor" },
]
