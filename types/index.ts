// types/index.ts - Definições de tipos para o projeto

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  hoverImage?: string;
  category: string;
  description?: string;
  isNew?: boolean;
  isOnSale?: boolean;
  isFeatured?: boolean;
  colors?: string[];
  sizes?: string[];
  stock?: number;
  rating?: number;
  reviewCount?: number;
  brand?: string;
  material?: string;
  careInstructions?: string[];
  tags?: string[];
}

export interface Category {
  id: number;
  name: string;
  image: string;
  link: string;
  description?: string;
  itemCount?: number;
  isActive?: boolean;
  subcategories?: Category[];
  parentId?: number;
}

export interface BannerSlide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  backgroundColor: string;
  isActive?: boolean;
}

export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: "F" | "M" | "Other";
  preferences?: UserPreferences;
  addresses?: Address[];
  wishlist?: number[]; // Product IDs
}

export interface UserPreferences {
  favoriteCategories?: string[];
  preferredSizes?: string[];
  preferredColors?: string[];
  newsletter?: boolean;
  smsNotifications?: boolean;
  emailNotifications?: boolean;
}

export interface Address {
  id: number;
  type: "home" | "work" | "other";
  name: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault?: boolean;
}

export interface CartItem {
  productId: number;
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
  selectedOptions?: { [key: string]: string };
}

export interface Order {
  id: string;
  userId: number;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  taxes: number;
  discount: number;
  total: number;
  status:
    | "pending"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";
  paymentMethod: string;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  shippingAddress: Address;
  billingAddress?: Address;
  trackingCode?: string;
  estimatedDelivery?: string;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface Review {
  id: number;
  productId: number;
  userId: number;
  userName: string;
  userAvatar?: string;
  rating: number; // 1-5
  title?: string;
  comment: string;
  images?: string[];
  verified?: boolean; // Verified purchase
  helpful?: number; // Number of helpful votes
  createdAt: string;
  updatedAt?: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  type: "percentage" | "fixed" | "freeShipping";
  value: number;
  minOrderValue?: number;
  maxDiscount?: number;
  validFrom: string;
  validUntil: string;
  usageLimit?: number;
  usageCount: number;
  isActive: boolean;
  applicableCategories?: string[];
  excludeCategories?: string[];
  applicableProducts?: number[];
  excludeProducts?: number[];
}

export interface ShippingOption {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedDays: number;
  provider: string;
  trackingAvailable: boolean;
}

export interface PaymentMethod {
  id: string;
  type: "creditCard" | "debitCard" | "pix" | "boleto" | "paypal";
  name: string;
  icon: string;
  installments?: number[];
  processingFee?: number;
  isActive: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface SearchFilters {
  categories?: string[];
  priceRange?: {
    min: number;
    max: number;
  };
  sizes?: string[];
  colors?: string[];
  brands?: string[];
  isOnSale?: boolean;
  isNew?: boolean;
  rating?: number;
  sortBy?:
    | "price_asc"
    | "price_desc"
    | "name_asc"
    | "name_desc"
    | "newest"
    | "rating"
    | "popularity";
}

export interface SearchParams extends SearchFilters {
  query?: string;
  page?: number;
  limit?: number;
}

export interface Wishlist {
  id: number;
  userId: number;
  productId: number;
  product: Product;
  addedAt: string;
}

export interface Newsletter {
  id: number;
  email: string;
  name?: string;
  isActive: boolean;
  subscribedAt: string;
  preferences?: {
    newProducts?: boolean;
    promotions?: boolean;
    styleGuides?: boolean;
    events?: boolean;
  };
}

export interface Brand {
  id: number;
  name: string;
  logo?: string;
  description?: string;
  website?: string;
  isActive: boolean;
}

export interface Size {
  id: string;
  name: string;
  category: string; // 'clothing', 'shoes', 'accessories'
  measurements?: {
    [key: string]: string; // e.g., { "bust": "88-92cm", "waist": "68-72cm" }
  };
  sortOrder: number;
}

export interface Color {
  id: string;
  name: string;
  hexCode: string;
  category?: string;
  isActive: boolean;
}

export interface SeoData {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
}

export interface PageProps {
  params?: { [key: string]: string };
  searchParams?: { [key: string]: string | string[] | undefined };
}

// Component Props Types
export interface HeaderProps {
  className?: string;
}

export interface HeroBannerProps {
  slides?: BannerSlide[];
  autoSlide?: boolean;
  slideInterval?: number;
  className?: string;
}

export interface ProductGridProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
  showFilters?: boolean;
  loading?: boolean;
  error?: string;
  className?: string;
}

export interface CategoriesSectionProps {
  title?: string;
  categories: Category[];
  layout?: "grid" | "carousel";
  showItemCount?: boolean;
  className?: string;
}

export interface FooterProps {
  className?: string;
}

export interface ProductCardProps {
  product: Product;
  showQuickView?: boolean;
  showWishlist?: boolean;
  showCompare?: boolean;
  className?: string;
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
  acceptTerms: boolean;
  newsletter?: boolean;
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface CheckoutForm {
  shippingAddress: Address;
  billingAddress?: Address;
  useSameAddress: boolean;
  paymentMethod: string;
  shippingOption: string;
  couponCode?: string;
  notes?: string;
}

// State Management Types
export interface CartState {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  taxes: number;
  discount: number;
  total: number;
  coupon?: Coupon;
  isLoading: boolean;
  error?: string;
}

export interface UserState {
  user?: User;
  isAuthenticated: boolean;
  isLoading: boolean;
  error?: string;
}

export interface ProductState {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  filters: SearchFilters;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  isLoading: boolean;
  error?: string;
}

export interface WishlistState {
  items: Wishlist[];
  isLoading: boolean;
  error?: string;
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type CreateProductInput = Omit<Product, "id">;

export type UpdateProductInput = Partial<Omit<Product, "id">> & { id: number };

export type CreateCategoryInput = Omit<Category, "id">;

export type UpdateCategoryInput = Partial<Omit<Category, "id">> & {
  id: number;
};

// API Endpoints Types
export interface ProductsApiResponse extends ApiResponse<Product[]> {}

export interface ProductApiResponse extends ApiResponse<Product> {}

export interface CategoriesApiResponse extends ApiResponse<Category[]> {}

export interface OrdersApiResponse extends ApiResponse<Order[]> {}

export interface OrderApiResponse extends ApiResponse<Order> {}
