// Enum para categorias de produtos

// Enum para categorias de badges (nomes exibidos nos badges)
export enum Categorias {
  VESTIDOS_LONGOS = "Vestidos Longos",
  CONJUNTOS = "Conjuntos",
  JEANS = "Jeans",
  T_SHIRTS = "T-Shirts",
  BLUSAS = "Blusas",
  SAIAS = "Saias",
  TUBINHOS = "Tubinhos",
  MACAQUINHOS = "Macaquinhos",
}

// Mapeamento entre badges e categorias de produtos
export const CATEGORIA_MAPPING: Record<Categorias, Categorias[]> = {
  [Categorias.VESTIDOS_LONGOS]: [Categorias.VESTIDOS_LONGOS],
  [Categorias.CONJUNTOS]: [Categorias.CONJUNTOS],
  [Categorias.JEANS]: [Categorias.JEANS],
  [Categorias.T_SHIRTS]: [Categorias.BLUSAS],
  [Categorias.BLUSAS]: [Categorias.BLUSAS],
  [Categorias.SAIAS]: [Categorias.SAIAS],
  [Categorias.TUBINHOS]: [Categorias.TUBINHOS],
  [Categorias.MACAQUINHOS]: [Categorias.MACAQUINHOS],
};

// Interface para produtos
export interface Produto {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  hoverImage: string;
  category: Categorias;
  Novidade?: boolean;
  Promocao?: boolean;
  colors: string[];
  sizes: string[];
}

// Interface para categorias de badges
export interface CategoriaBadge {
  id: number;
  name: Categorias;
  image: string;
  link: string;

  isActive?: boolean;
}

// Mock data for products
export const ProdutosEmDestaque: Produto[] = [
  {
    id: 1,
    name: "Vestido Midi Floral Elegante",
    price: 149.9,
    originalPrice: 199.9,
    image: "/vestido5.jpg",
    hoverImage: "/vestido6.jpg",
    category: Categorias.VESTIDOS_LONGOS,
    Novidade: true,
    Promocao: true,
    colors: ["#FF6B9D", "#4ECDC4", "#45B7D1", "#96CEB4"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 2,
    name: "Blusa Cropped Listrada",
    price: 79.9,
    image: "/vestido1.jpg",
    hoverImage: "/vestido2.jpg",
    category: Categorias.BLUSAS,
    Novidade: true,
    colors: ["#FF6B9D", "#000000", "#FFFFFF"],
    sizes: ["P", "M", "G"],
  },
  {
    id: 3,
    name: "Calça Wide Leg Premium",
    price: 189.9,
    originalPrice: 249.9,
    image: "/vestido3.jpg",
    hoverImage: "/vestido4.jpg",
    category: Categorias.JEANS,
    Novidade: true,
    colors: ["#8B4513", "#000000", "#2F4F4F"],
    sizes: ["36", "38", "40", "42", "44"],
  },
  {
    id: 4,
    name: "Conjunto Blazer + Short",
    price: 299.9,
    image: "/calca1.jpg",
    hoverImage: "/calca2.jpg",
    category: Categorias.CONJUNTOS,
    Novidade: true,
    colors: ["#FF6B9D", "#4ECDC4", "#000000"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 5,
    name: "Vestido Longo Festa",
    price: 399.9,
    originalPrice: 499.9,
    image: "/tubinho1.jpg",
    hoverImage: "/tubinho2.jpg",
    category: Categorias.VESTIDOS_LONGOS,
    Promocao: true,
    colors: ["#FF1493", "#000000", "#4169E1"],
    sizes: ["P", "M", "G"],
  },
  {
    id: 6,
    name: "Short Jeans Destroyed",
    price: 99.9,
    image: "/vestido7.jpg",
    hoverImage: "/vestido8.jpg",
    category: Categorias.T_SHIRTS,
    colors: ["#4682B4", "#000080"],
    sizes: ["36", "38", "40", "42"],
  },
  {
    id: 7,
    name: "Blusa Manga Longa Básica",
    price: 59.9,
    image: "/vestido9.jpg",
    hoverImage: "/vestido10.jpg",
    category: Categorias.BLUSAS,
    colors: ["#FF6B9D", "#FFFFFF", "#000000", "#808080", "#4ECDC4"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 8,
    name: "Vestido Tubinho Executivo",
    price: 199.9,
    originalPrice: 299.9,
    image: "/tubinho3.jpg",
    hoverImage: "/tubinho2.jpg",
    category: Categorias.TUBINHOS,
    Promocao: true,
    colors: ["#000000", "#2F4F4F", "#8B0000"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 9,
    name: "Vestido Teste",
    price: 199.9,
    originalPrice: 299.9,
    image: "/tubinho1.jpg",
    hoverImage: "/tubinho2.jpg",
    category: Categorias.TUBINHOS,
    Promocao: true,
    colors: ["#000000", "#2F4F4F", "#8B0000"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 10,
    name: "Blusa",
    price: 199.9,
    originalPrice: 299.9,
    image: "/blusa.jpg",
    hoverImage: "/blusa.jpg",
    category: Categorias.BLUSAS,
    Promocao: true,
    colors: ["#000000", "#2F4F4F", "#8B0000"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 11,
    name: "Vestido Tubinho",
    price: 199.9,
    originalPrice: 299.9,
    image: "/tubinho2.jpg",
    hoverImage: "/tubinho2.jpg",
    category: Categorias.TUBINHOS,
    Promocao: true,
    colors: ["#000000", "#2F4F4F", "#8B0000"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 12,
    name: "Macaquinho",
    price: 199.9,
    originalPrice: 299.9,
    image: "/macaquinho/macaquinho1.jpg",
    hoverImage: "/macaquinho/macaquinho2.jpg",
    category: Categorias.MACAQUINHOS,
    Promocao: true,
    colors: ["#000000", "#2F4F4F", "#8B0000"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 13,
    name: "Macaquinho",
    price: 199.9,
    originalPrice: 299.9,
    image: "/macaquinho/macaquinho2.jpg",
    hoverImage: "/macaquinho/macaquinho1.jpg",
    category: Categorias.MACAQUINHOS,
    Promocao: true,
    colors: ["#000000", "#2F4F4F", "#8B0000"],
    sizes: ["P", "M", "G", "GG"],
  },
  {
    id: 14,
    name: "Saia",
    price: 199.9,
    originalPrice: 299.9,
    image: "/saia.jpg",
    hoverImage: "/saia.jpg",
    category: Categorias.SAIAS,
    Promocao: true,
    colors: ["#000000", "#2F4F4F", "#8B0000"],
    sizes: ["P", "M", "G", "GG"],
  },
];

// Mock data for categories
export const categorias: CategoriaBadge[] = [
  {
    id: 1,
    name: Categorias.VESTIDOS_LONGOS,
    image: "/vestido8.jpg",
    link: "/",

    isActive: true,
  },
  {
    id: 2,
    name: Categorias.CONJUNTOS,
    image: "/conjunto.jpg",
    link: "/",
  },
  {
    id: 3,
    name: Categorias.JEANS,
    image: "/jeans.jpg",
    link: "/",
  },
  {
    id: 4,
    name: Categorias.T_SHIRTS,
    image: "/T-Shirts.jpg",
    link: "/",
  },
  {
    id: 5,
    name: Categorias.BLUSAS,
    image: "/blusa.jpg",
    link: "/",

    isActive: true,
  },
  {
    id: 6,
    name: Categorias.SAIAS,
    image: "/saia.jpg",
    link: "/",
  },
  {
    id: 7,
    name: Categorias.TUBINHOS,
    image: "/tubinho1.jpg",
    link: "/",
  },
  {
    id: 8,
    name: Categorias.MACAQUINHOS,
    image: "/macaquinho/macaquinho1.jpg",
    link: "/",
  },
];
