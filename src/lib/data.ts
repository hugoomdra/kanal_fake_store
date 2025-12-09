// Types
export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: Category;
  stock: number;
  variants?: Variant[];
  featured?: boolean;
  rating: number;
  reviewCount: number;
}

export interface Variant {
  type: "size" | "color";
  name: string;
  value: string;
  priceModifier?: number;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  comment: string;
  avatar: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  siret: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
  email: string;
  foundedYear: number;
}

// Company Info
export const companyInfo: CompanyInfo = {
  name: "La Maison du Thé",
  legalName: "La Maison du Thé SARL",
  siret: "123 456 789 00012",
  address: "42 rue du Commerce",
  city: "Paris",
  postalCode: "75001",
  country: "France",
  phone: "+33 1 42 33 44 55",
  email: "contact@lamaisonduthefictif.fr",
  foundedYear: 1987,
};

// Categories
export const categories: Category[] = [
  {
    id: "cat-1",
    slug: "tasses",
    name: "Tasses",
    description: "Découvrez notre collection de tasses artisanales, parfaites pour savourer vos boissons chaudes préférées.",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
  },
  {
    id: "cat-2",
    slug: "thes",
    name: "Thés",
    description: "Une sélection raffinée de thés du monde entier, des grands crus aux mélanges exclusifs.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
  },
  {
    id: "cat-3",
    slug: "cafes",
    name: "Cafés",
    description: "Des cafés d'exception torréfiés avec passion pour éveiller vos sens.",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
  },
  {
    id: "cat-4",
    slug: "accessoires",
    name: "Accessoires",
    description: "Tous les accessoires indispensables pour préparer et déguster thés et cafés.",
    image: "https://images.unsplash.com/photo-1530968033775-2c92736b131e?w=800&q=80",
  },
];

// Products
export const products: Product[] = [
  // Tasses (8 products)
  {
    id: "prod-1",
    slug: "tasse-ceramique-artisanale-bleu",
    name: "Tasse Céramique Artisanale Bleu Océan",
    description: "Cette magnifique tasse en céramique artisanale est façonnée à la main par nos artisans partenaires au Japon. Son émail bleu océan unique capture la lumière différemment selon l'angle, créant un effet hypnotique. Parfaite pour vos moments de dégustation, elle conserve la chaleur de vos boissons tout en restant agréable au toucher. Chaque pièce est unique, avec de légères variations qui témoignent de son caractère artisanal.",
    shortDescription: "Tasse artisanale japonaise en céramique avec émail bleu océan unique.",
    price: 34.90,
    images: [
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
      "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=800&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    ],
    category: categories[0],
    stock: 25,
    variants: [
      { type: "size", name: "Standard (250ml)", value: "250ml" },
      { type: "size", name: "Grande (350ml)", value: "350ml", priceModifier: 5 },
    ],
    featured: true,
    rating: 4.8,
    reviewCount: 47,
  },
  {
    id: "prod-2",
    slug: "tasse-porcelaine-fine-or",
    name: "Tasse Porcelaine Fine Liseré Or",
    description: "Élégance intemporelle avec cette tasse en porcelaine fine de Limoges. Le liseré or 24 carats apporte une touche de raffinement à votre service à thé. La finesse de la porcelaine permet de voir la couleur du thé par transparence, un plaisir pour les yeux autant que pour le palais.",
    shortDescription: "Porcelaine de Limoges avec liseré or 24 carats pour un service raffiné.",
    price: 49.90,
    originalPrice: 59.90,
    images: [
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80",
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&q=80",
    ],
    category: categories[0],
    stock: 15,
    variants: [
      { type: "color", name: "Blanc/Or", value: "white-gold" },
      { type: "color", name: "Ivoire/Or", value: "ivory-gold" },
    ],
    featured: true,
    rating: 4.9,
    reviewCount: 32,
  },
  {
    id: "prod-3",
    slug: "mug-design-scandinave",
    name: "Mug Design Scandinave",
    description: "Inspiré du design nordique, ce mug allie fonctionnalité et esthétique minimaliste. Sa forme ergonomique s'adapte parfaitement à la main, tandis que son intérieur émaillé préserve les arômes de votre boisson. Idéal pour le quotidien comme pour les grandes occasions.",
    shortDescription: "Design épuré d'inspiration nordique, parfait pour le quotidien.",
    price: 24.90,
    images: [
      "https://images.unsplash.com/photo-1481833761820-0509d3217039?w=800&q=80",
      "https://images.unsplash.com/photo-1497515114889-e129a17de61d?w=800&q=80",
    ],
    category: categories[0],
    stock: 50,
    variants: [
      { type: "color", name: "Blanc", value: "white" },
      { type: "color", name: "Gris", value: "grey" },
      { type: "color", name: "Noir", value: "black" },
    ],
    rating: 4.6,
    reviewCount: 89,
  },
  {
    id: "prod-4",
    slug: "tasse-double-paroi-verre",
    name: "Tasse Double Paroi en Verre",
    description: "Innovation et élégance réunies dans cette tasse en verre borosilicate double paroi. La technologie double paroi maintient vos boissons chaudes tout en gardant l'extérieur froid. Un spectacle visuel unique qui met en valeur la couleur de vos infusions.",
    shortDescription: "Verre borosilicate double paroi pour une isolation parfaite.",
    price: 19.90,
    images: [
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80",
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&q=80",
    ],
    category: categories[0],
    stock: 75,
    variants: [
      { type: "size", name: "200ml", value: "200ml" },
      { type: "size", name: "300ml", value: "300ml", priceModifier: 4 },
      { type: "size", name: "400ml", value: "400ml", priceModifier: 8 },
    ],
    rating: 4.7,
    reviewCount: 156,
  },
  {
    id: "prod-5",
    slug: "tasse-terre-cuite-provence",
    name: "Tasse Terre Cuite de Provence",
    description: "Authentique tasse en terre cuite, fabriquée dans les ateliers traditionnels de Provence. Son aspect rustique et chaleureux apporte une touche de caractère à votre table. L'émail naturel préserve les saveurs tout en offrant une résistance optimale.",
    shortDescription: "Fabrication artisanale provençale, charme authentique.",
    price: 22.90,
    images: [
      "https://images.unsplash.com/photo-1565452344744-eb2c23c7b3f4?w=800&q=80",
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
    ],
    category: categories[0],
    stock: 30,
    rating: 4.5,
    reviewCount: 28,
  },
  {
    id: "prod-6",
    slug: "set-tasses-expresso-italien",
    name: "Set 4 Tasses Expresso Italien",
    description: "Ensemble de 4 tasses à expresso dans la plus pure tradition italienne. Porcelaine épaisse pour maintenir la température idéale de votre café. Design classique avec une touche contemporaine.",
    shortDescription: "Set de 4 tasses expresso en porcelaine épaisse style italien.",
    price: 39.90,
    images: [
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    ],
    category: categories[0],
    stock: 20,
    featured: true,
    rating: 4.8,
    reviewCount: 64,
  },
  {
    id: "prod-7",
    slug: "bol-matcha-traditionnel",
    name: "Bol à Matcha Traditionnel Chawan",
    description: "Authentique bol chawan japonais pour la cérémonie du thé matcha. Façonné selon les techniques ancestrales, ce bol permet un fouettage optimal du matcha. Sa forme évasée facilite la dissolution de la poudre et la formation d'une mousse onctueuse.",
    shortDescription: "Bol chawan traditionnel japonais pour la cérémonie du matcha.",
    price: 45.90,
    images: [
      "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=800&q=80",
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800&q=80",
    ],
    category: categories[0],
    stock: 12,
    rating: 4.9,
    reviewCount: 21,
  },
  {
    id: "prod-8",
    slug: "tasse-voyage-isotherme",
    name: "Tasse de Voyage Isotherme Premium",
    description: "Emportez votre thé ou café partout avec cette tasse isotherme haut de gamme. Double paroi en acier inoxydable pour garder vos boissons chaudes 8h ou froides 12h. Couvercle anti-fuites et design élégant.",
    shortDescription: "Isotherme 8h chaud, 12h froid. Idéale pour les déplacements.",
    price: 35.90,
    images: [
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80",
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&q=80",
    ],
    category: categories[0],
    stock: 45,
    variants: [
      { type: "color", name: "Noir Mat", value: "matte-black" },
      { type: "color", name: "Acier Brossé", value: "brushed-steel" },
      { type: "color", name: "Vert Forêt", value: "forest-green" },
    ],
    rating: 4.6,
    reviewCount: 203,
  },

  // Thés (8 products)
  {
    id: "prod-9",
    slug: "the-vert-japonais-gyokuro",
    name: "Thé Vert Japonais Gyokuro Premium",
    description: "Le Gyokuro est considéré comme le plus prestigieux des thés verts japonais. Cultivé à l'ombre pendant les dernières semaines avant la récolte, il développe une saveur umami incomparable et une douceur veloutée. Notes de chlorophylle, d'algues marines et une finale persistante.",
    shortDescription: "Le roi des thés verts japonais, saveur umami exceptionnelle.",
    price: 32.90,
    images: [
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80",
    ],
    category: categories[1],
    stock: 40,
    variants: [
      { type: "size", name: "50g", value: "50g" },
      { type: "size", name: "100g", value: "100g", priceModifier: 28 },
      { type: "size", name: "200g", value: "200g", priceModifier: 52 },
    ],
    featured: true,
    rating: 4.9,
    reviewCount: 78,
  },
  {
    id: "prod-10",
    slug: "the-noir-darjeeling-first-flush",
    name: "Thé Noir Darjeeling First Flush",
    description: "Première récolte de printemps des jardins d'altitude de Darjeeling, le 'Champagne des thés'. Notes florales délicates, légèrement muscatées avec une astringence fine. Un thé d'exception pour les connaisseurs.",
    shortDescription: "Premier flush de Darjeeling, le champagne des thés noirs.",
    price: 28.90,
    images: [
      "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800&q=80",
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
    ],
    category: categories[1],
    stock: 35,
    variants: [
      { type: "size", name: "50g", value: "50g" },
      { type: "size", name: "100g", value: "100g", priceModifier: 24 },
    ],
    rating: 4.8,
    reviewCount: 45,
  },
  {
    id: "prod-11",
    slug: "the-oolong-taiwan-dong-ding",
    name: "Thé Oolong Dong Ding de Taiwan",
    description: "Ce thé oolong de montagne de Taiwan est légèrement torréfié, lui conférant des notes de miel, de noisette et de fleurs. Sa liqueur dorée et son goût rond en font un thé polyvalent, parfait à toute heure de la journée.",
    shortDescription: "Oolong taiwanais torréfié, notes de miel et noisette.",
    price: 26.90,
    images: [
      "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=800&q=80",
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80",
    ],
    category: categories[1],
    stock: 28,
    rating: 4.7,
    reviewCount: 52,
  },
  {
    id: "prod-12",
    slug: "the-blanc-aiguilles-argent",
    name: "Thé Blanc Aiguilles d'Argent Bai Hao",
    description: "Récolté uniquement au printemps dans le Fujian, ce thé blanc est composé exclusivement de bourgeons recouverts d'un fin duvet argenté. Saveur délicate, notes de miel, de poire et de châtaigne. Un thé rare et précieux.",
    shortDescription: "Thé blanc rare du Fujian, bourgeons argentés, saveur délicate.",
    price: 38.90,
    originalPrice: 45.90,
    images: [
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
      "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800&q=80",
    ],
    category: categories[1],
    stock: 15,
    featured: true,
    rating: 4.9,
    reviewCount: 33,
  },
  {
    id: "prod-13",
    slug: "the-matcha-ceremonial",
    name: "Matcha Cérémonial Grade A",
    description: "Poudre de thé vert matcha de qualité cérémoniale, issue des premières récoltes de printemps. Couleur vert jade intense, texture soyeuse et goût umami profond. Idéal pour la cérémonie du thé ou un latte matcha onctueux.",
    shortDescription: "Matcha qualité cérémoniale, vert jade intense, goût umami.",
    price: 42.90,
    images: [
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800&q=80",
      "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=800&q=80",
    ],
    category: categories[1],
    stock: 22,
    variants: [
      { type: "size", name: "30g", value: "30g" },
      { type: "size", name: "50g", value: "50g", priceModifier: 25 },
      { type: "size", name: "100g", value: "100g", priceModifier: 65 },
    ],
    rating: 4.8,
    reviewCount: 127,
  },
  {
    id: "prod-14",
    slug: "the-earl-grey-bergamote",
    name: "Earl Grey Bergamote de Calabre",
    description: "Notre interprétation du classique Earl Grey utilise une bergamote AOP de Calabre pour une fraîcheur incomparable. Base de thé noir de Ceylan, légèrement maltée, rehaussée par les agrumes. Un incontournable revisité.",
    shortDescription: "Earl Grey premium avec bergamote AOP de Calabre.",
    price: 18.90,
    images: [
      "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800&q=80",
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
    ],
    category: categories[1],
    stock: 60,
    variants: [
      { type: "size", name: "100g", value: "100g" },
      { type: "size", name: "200g", value: "200g", priceModifier: 15 },
    ],
    rating: 4.6,
    reviewCount: 234,
  },
  {
    id: "prod-15",
    slug: "rooibos-vanille-caramel",
    name: "Rooibos Vanille Caramel",
    description: "Infusion sans théine à base de rooibos sud-africain, naturellement douce, agrémentée de vraie vanille bourbon et de morceaux de caramel. Idéale en soirée ou pour les personnes sensibles à la caféine.",
    shortDescription: "Rooibos gourmand sans théine, vanille bourbon et caramel.",
    price: 14.90,
    images: [
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80",
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
    ],
    category: categories[1],
    stock: 55,
    rating: 4.5,
    reviewCount: 189,
  },
  {
    id: "prod-16",
    slug: "the-chai-epices-bio",
    name: "Thé Chaï aux Épices Bio",
    description: "Notre mélange chaï authentique combine thé noir Assam corsé avec cannelle, cardamome, gingembre, clou de girofle et poivre noir. Tous les ingrédients sont issus de l'agriculture biologique. Parfait avec un nuage de lait.",
    shortDescription: "Chaï authentique bio aux épices indiennes, idéal avec du lait.",
    price: 16.90,
    images: [
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80",
    ],
    category: categories[1],
    stock: 48,
    rating: 4.7,
    reviewCount: 156,
  },

  // Cafés (7 products)
  {
    id: "prod-17",
    slug: "cafe-ethiopie-yirgacheffe",
    name: "Café Éthiopie Yirgacheffe",
    description: "Berceau du café, l'Éthiopie nous offre ce Yirgacheffe aux notes florales et fruitées exceptionnelles. Arômes de jasmin, bergamote et fruits rouges. Acidité vive et corps léger pour un café d'une finesse rare. Torréfaction légère pour préserver les arômes d'origine.",
    shortDescription: "Café éthiopien floral et fruité, torréfaction légère.",
    price: 15.90,
    images: [
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
    ],
    category: categories[2],
    stock: 45,
    variants: [
      { type: "size", name: "Grains 250g", value: "beans-250g" },
      { type: "size", name: "Grains 500g", value: "beans-500g", priceModifier: 13 },
      { type: "size", name: "Moulu 250g", value: "ground-250g" },
    ],
    featured: true,
    rating: 4.8,
    reviewCount: 92,
  },
  {
    id: "prod-18",
    slug: "cafe-colombie-supremo",
    name: "Café Colombie Supremo",
    description: "Grand cru de Colombie, ce Supremo provient des hauts plateaux de Huila. Notes de caramel, noix et une pointe d'agrumes. Corps moyen et acidité équilibrée pour un café polyvalent, excellent en filtre comme en espresso.",
    shortDescription: "Café colombien équilibré, notes de caramel et noix.",
    price: 14.50,
    images: [
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    ],
    category: categories[2],
    stock: 60,
    variants: [
      { type: "size", name: "Grains 250g", value: "beans-250g" },
      { type: "size", name: "Grains 500g", value: "beans-500g", priceModifier: 12 },
      { type: "size", name: "Grains 1kg", value: "beans-1kg", priceModifier: 30 },
    ],
    rating: 4.6,
    reviewCount: 178,
  },
  {
    id: "prod-19",
    slug: "cafe-blend-maison",
    name: "Blend Signature Maison du Thé",
    description: "Notre assemblage signature, créé par notre maître torréfacteur. Mélange de cafés du Brésil, Guatemala et Indonésie pour un profil complexe et équilibré. Notes de chocolat noir, noisette et une finale épicée. L'essence même de notre savoir-faire.",
    shortDescription: "Notre blend signature, chocolat noir et noisette.",
    price: 13.90,
    images: [
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
    ],
    category: categories[2],
    stock: 80,
    variants: [
      { type: "size", name: "250g", value: "250g" },
      { type: "size", name: "500g", value: "500g", priceModifier: 11 },
      { type: "size", name: "1kg", value: "1kg", priceModifier: 25 },
    ],
    featured: true,
    rating: 4.7,
    reviewCount: 312,
  },
  {
    id: "prod-20",
    slug: "cafe-decafeine-suisse",
    name: "Décaféiné Méthode Suisse",
    description: "Pour ceux qui aiment le goût du café sans la caféine. Décaféiné par la méthode Swiss Water, 100% naturelle et sans solvants chimiques. Base de café colombien aux notes de chocolat au lait et fruits secs. Toute la saveur, sans les effets de la caféine.",
    shortDescription: "Décaféiné naturel méthode Swiss Water, goût préservé.",
    price: 16.90,
    images: [
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    ],
    category: categories[2],
    stock: 35,
    rating: 4.5,
    reviewCount: 67,
  },
  {
    id: "prod-21",
    slug: "cafe-espresso-italien",
    name: "Espresso Tradition Italienne",
    description: "Un espresso dans la pure tradition italienne. Assemblage de robusta et arabica pour une crema épaisse et persistante. Notes de cacao amer, pain grillé et une belle intensité. Parfait pour l'espresso, le cappuccino ou le latte.",
    shortDescription: "Espresso italien intense, crema généreuse, notes cacaotées.",
    price: 12.90,
    images: [
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
    ],
    category: categories[2],
    stock: 70,
    variants: [
      { type: "size", name: "250g", value: "250g" },
      { type: "size", name: "500g", value: "500g", priceModifier: 10 },
    ],
    rating: 4.6,
    reviewCount: 245,
  },
  {
    id: "prod-22",
    slug: "cafe-guatemala-antigua",
    name: "Café Guatemala Antigua",
    description: "Cultivé dans les sols volcaniques de la région d'Antigua, ce café offre une complexité remarquable. Notes de chocolat noir, épices douces et une subtile acidité d'agrumes. Corps plein et finale longue. Un grand cru à découvrir.",
    shortDescription: "Grand cru guatémaltèque, chocolat noir et épices.",
    price: 17.90,
    images: [
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    ],
    category: categories[2],
    stock: 25,
    rating: 4.8,
    reviewCount: 54,
  },
  {
    id: "prod-23",
    slug: "cafe-sumatra-mandheling",
    name: "Café Sumatra Mandheling",
    description: "Café indonésien au caractère affirmé. Le processus de séchage semi-lavé lui confère des notes terreuses uniques, de tabac, bois précieux et chocolat. Corps très dense et acidité faible. Pour les amateurs de cafés intenses et originaux.",
    shortDescription: "Café indonésien puissant, notes terreuses et boisées.",
    price: 16.50,
    images: [
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
    ],
    category: categories[2],
    stock: 30,
    rating: 4.5,
    reviewCount: 43,
  },

  // Accessoires (7 products)
  {
    id: "prod-24",
    slug: "theiere-fonte-japon",
    name: "Théière Fonte du Japon Tetsubin",
    description: "Authentique théière en fonte japonaise (tetsubin), fabriquée selon les méthodes traditionnelles de Nambu. Intérieur émaillé pour préserver les saveurs, la fonte diffuse la chaleur de façon homogène. Livrée avec filtre inox amovible.",
    shortDescription: "Théière fonte japonaise traditionnelle avec filtre inox.",
    price: 89.90,
    originalPrice: 110.00,
    images: [
      "https://images.unsplash.com/photo-1530968033775-2c92736b131e?w=800&q=80",
      "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=800&q=80",
    ],
    category: categories[3],
    stock: 12,
    variants: [
      { type: "color", name: "Noir", value: "black" },
      { type: "color", name: "Rouge Bordeaux", value: "burgundy" },
      { type: "color", name: "Vert Bronze", value: "bronze-green" },
    ],
    featured: true,
    rating: 4.9,
    reviewCount: 38,
  },
  {
    id: "prod-25",
    slug: "moulin-cafe-manuel",
    name: "Moulin à Café Manuel Premium",
    description: "Moulin à café manuel avec meules coniques en céramique pour une mouture précise et homogène. 18 réglages de mouture du turc à la presse française. Corps en acier inoxydable, récipient en verre. Le compagnon idéal des amateurs de café fraîchement moulu.",
    shortDescription: "Moulin manuel meules céramique, 18 réglages de mouture.",
    price: 54.90,
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    ],
    category: categories[3],
    stock: 25,
    rating: 4.7,
    reviewCount: 89,
  },
  {
    id: "prod-26",
    slug: "infuseur-the-inox",
    name: "Infuseur à Thé Inox Premium",
    description: "Infuseur en acier inoxydable 18/10 avec micro-perforations pour une infusion optimale. La chaîne et le crochet permettent de le suspendre dans toute taille de tasse. Facile à nettoyer, passe au lave-vaisselle.",
    shortDescription: "Infuseur inox micro-perforé pour une infusion parfaite.",
    price: 9.90,
    images: [
      "https://images.unsplash.com/photo-1530968033775-2c92736b131e?w=800&q=80",
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
    ],
    category: categories[3],
    stock: 100,
    rating: 4.4,
    reviewCount: 312,
  },
  {
    id: "prod-27",
    slug: "boite-the-bambou",
    name: "Boîte à Thé en Bambou",
    description: "Élégante boîte de rangement en bambou naturel pour conserver vos thés. Couvercle hermétique pour préserver les arômes. Quatre compartiments pour organiser vos variétés préférées. Matériau écologique et durable.",
    shortDescription: "Boîte bambou 4 compartiments, conservation optimale.",
    price: 29.90,
    images: [
      "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=800&q=80",
      "https://images.unsplash.com/photo-1530968033775-2c92736b131e?w=800&q=80",
    ],
    category: categories[3],
    stock: 40,
    rating: 4.6,
    reviewCount: 67,
  },
  {
    id: "prod-28",
    slug: "fouet-matcha-chasen",
    name: "Fouet à Matcha Chasen Bambou",
    description: "Authentique chasen (fouet à matcha) en bambou, fabriqué à la main au Japon. 80 brins finement sculptés pour une mousse parfaite. Outil indispensable pour préparer un matcha onctueux selon la tradition.",
    shortDescription: "Fouet traditionnel japonais 80 brins pour matcha parfait.",
    price: 24.90,
    images: [
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800&q=80",
      "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=800&q=80",
    ],
    category: categories[3],
    stock: 35,
    rating: 4.8,
    reviewCount: 45,
  },
  {
    id: "prod-29",
    slug: "cafetiere-piston-bodum",
    name: "Cafetière à Piston 1L",
    description: "Cafetière à piston classique pour un café riche en arômes. Verre borosilicate résistant à la chaleur, structure en acier inoxydable. Filtre mesh en acier pour une extraction optimale. Capacité 1 litre (8 tasses).",
    shortDescription: "Cafetière piston 1L, verre borosilicate, filtre inox.",
    price: 34.90,
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    ],
    category: categories[3],
    stock: 50,
    rating: 4.5,
    reviewCount: 178,
  },
  {
    id: "prod-30",
    slug: "balance-precision-cafe",
    name: "Balance de Précision pour Café",
    description: "Balance digitale de précision au 0.1g près avec minuteur intégré. Indispensable pour reproduire la recette parfaite de votre café. Plateau en silicone antidérapant, USB rechargeable, design compact.",
    shortDescription: "Balance précision 0.1g avec minuteur, USB rechargeable.",
    price: 39.90,
    images: [
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    ],
    category: categories[3],
    stock: 30,
    rating: 4.7,
    reviewCount: 92,
  },
];

// Reviews
export const reviews: Review[] = [
  {
    id: "rev-1",
    productId: "prod-1",
    author: "Marie L.",
    rating: 5,
    comment: "Magnifique tasse artisanale ! La couleur bleue est encore plus belle en vrai. Je l'utilise tous les matins pour mon thé et c'est un vrai plaisir.",
    date: "2024-11-15",
    verified: true,
  },
  {
    id: "rev-2",
    productId: "prod-1",
    author: "Pierre D.",
    rating: 4,
    comment: "Très belle qualité de céramique. Seul petit bémol, un peu plus petite que ce que j'imaginais mais parfaite pour un thé.",
    date: "2024-11-02",
    verified: true,
  },
  {
    id: "rev-3",
    productId: "prod-9",
    author: "Sophie M.",
    rating: 5,
    comment: "Le meilleur Gyokuro que j'ai goûté ! La saveur umami est incroyable. Je recommande de l'infuser à basse température pour en apprécier toute la finesse.",
    date: "2024-10-28",
    verified: true,
  },
  {
    id: "rev-4",
    productId: "prod-17",
    author: "Thomas B.",
    rating: 5,
    comment: "Ce café éthiopien est une révélation. Des notes florales que je n'avais jamais perçues dans un café. Torréfaction parfaite.",
    date: "2024-11-20",
    verified: true,
  },
  {
    id: "rev-5",
    productId: "prod-24",
    author: "Isabelle R.",
    rating: 5,
    comment: "Cette théière en fonte est un bijou. Elle garde le thé chaud pendant plus d'une heure et le verse parfaitement. Un achat que je ne regrette pas.",
    date: "2024-11-10",
    verified: true,
  },
  {
    id: "rev-6",
    productId: "prod-2",
    author: "François G.",
    rating: 5,
    comment: "Porcelaine d'une finesse extraordinaire. Le liseré or apporte une touche d'élégance parfaite pour recevoir des invités.",
    date: "2024-10-15",
    verified: true,
  },
  {
    id: "rev-7",
    productId: "prod-13",
    author: "Julie K.",
    rating: 4,
    comment: "Excellent matcha, couleur vive et goût authentique. Un peu cher mais la qualité est au rendez-vous.",
    date: "2024-11-08",
    verified: true,
  },
  {
    id: "rev-8",
    productId: "prod-19",
    author: "Marc A.",
    rating: 5,
    comment: "Le blend maison est devenu mon café quotidien. Équilibré, pas trop acide, parfait en espresso ou en filtre. Bravo !",
    date: "2024-11-25",
    verified: true,
  },
  {
    id: "rev-9",
    productId: "prod-25",
    author: "Catherine P.",
    rating: 4,
    comment: "Moulin de très bonne qualité, la mouture est régulière. Demande un peu d'huile de coude mais le résultat vaut l'effort !",
    date: "2024-10-30",
    verified: true,
  },
  {
    id: "rev-10",
    productId: "prod-12",
    author: "Antoine V.",
    rating: 5,
    comment: "Ce thé blanc est une pure merveille. Subtil, délicat, avec des notes de miel incroyables. À découvrir absolument.",
    date: "2024-11-18",
    verified: true,
  },
];

// Testimonials for homepage
export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    author: "Marie-Claire Dubois",
    role: "Cliente fidèle depuis 2019",
    comment: "La Maison du Thé a transformé ma façon d'apprécier le thé. Leur sélection est exceptionnelle et les conseils toujours pertinents. Je ne peux plus me passer de leur Gyokuro !",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    rating: 5,
  },
  {
    id: "test-2",
    author: "Jean-Philippe Martin",
    role: "Amateur de café",
    comment: "Enfin une boutique qui propose des cafés de spécialité de qualité. L'Éthiopie Yirgacheffe est simplement extraordinaire. Livraison rapide et soignée.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    rating: 5,
  },
  {
    id: "test-3",
    author: "Sophie Leroux",
    role: "Passionnée de céramique",
    comment: "Les tasses artisanales sont des petites œuvres d'art. Chaque matin devient un moment de plaisir avec ces pièces uniques. Service client exemplaire !",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    rating: 5,
  },
  {
    id: "test-4",
    author: "Laurent Moreau",
    role: "Restaurateur",
    comment: "Nous servons le blend signature de La Maison du Thé dans notre restaurant. Nos clients adorent et en redemandent. Un partenariat dont nous sommes fiers.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    rating: 5,
  },
];

// Team members for About page
export const teamMembers: TeamMember[] = [
  {
    id: "team-1",
    name: "Claire Fontaine",
    role: "Fondatrice & Directrice",
    bio: "Passionnée de thé depuis son séjour au Japon en 1985, Claire a fondé La Maison du Thé avec une vision : partager l'art du thé et du café de qualité avec tous.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
  },
  {
    id: "team-2",
    name: "Nicolas Berger",
    role: "Maître Torréfacteur",
    bio: "Fort de 20 ans d'expérience, Nicolas sélectionne et torréfie nos cafés avec une précision d'orfèvre. Chaque lot est goûté et approuvé personnellement.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    id: "team-3",
    name: "Yuki Tanaka",
    role: "Experte en Thés",
    bio: "Originaire de Kyoto, Yuki apporte son expertise des thés japonais et asiatiques. Elle voyage régulièrement à la source pour sélectionner les meilleures récoltes.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
  {
    id: "team-4",
    name: "Antoine Mercier",
    role: "Responsable Boutique",
    bio: "Premier point de contact de nos clients, Antoine est reconnu pour ses conseils personnalisés et sa connaissance encyclopédique de notre catalogue.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
  },
];

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.category.slug === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(productId: string, limit: number = 4): Product[] {
  const product = products.find((p) => p.id === productId);
  if (!product) return [];

  return products
    .filter((p) => p.id !== productId && p.category.id === product.category.id)
    .slice(0, limit);
}

export function getProductReviews(productId: string): Review[] {
  return reviews.filter((r) => r.productId === productId);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.category.name.toLowerCase().includes(lowerQuery)
  );
}

export function sortProducts(
  productList: Product[],
  sortBy: "price-asc" | "price-desc" | "name" | "newest"
): Product[] {
  const sorted = [...productList];
  switch (sortBy) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "newest":
    default:
      return sorted;
  }
}
