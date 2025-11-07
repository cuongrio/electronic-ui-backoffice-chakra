import { CouponType } from '@/config/enums';

export type AuthLogged = {
  username: string;
  name: string;
  role: string;
  accessToken: string;
  refreshToken: string;
};

export type Customer = {
  id?: string;
  code: string;
  name: string;
  phone: string;
  email: string;
  gender: string;
  source: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
};


export type BaseStore = {
  id?: string;
  code?: string;
  name?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  description?: string;
};

export type Unit = {
  id?: string;
  code: string;
  name: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type Brand = {
  id?: string;
  code: string;
  name: string;
  active?: boolean;
  image: string;
  store: BaseStore;
  createdAt?: string;
  updatedAt?: string;
};

export type Category = {
  id?: string;
  code: string;
  name: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
  image: string;
  parent: Category;
  store: BaseStore;
  slug: string;
};

export type Classification = {
  id?: string;
  code: string;
  name: string;
  active?: boolean;
  category?: Category;
  createdAt?: string;
  updatedAt?: string;
};

export type VariantCategory = {
  id?: string;
  code: string;
  name: string;
  active?: boolean;
  displayType?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type VariantValueCategory = {
  id?: string;
  code: string;
  value: string | number | boolean;
  active?: boolean;
  variantCategory?: VariantCategory;
  createdAt?: string;
  updatedAt?: string;
};

export type CategoryList = {
  page: number;
  size: number;
  hasMore: boolean;
  totalPages: number;
  totalItems: number;
  totalMoney?: number;
  results: Category[];
};

export interface Coupon {
  id: string;
  name: string;
  type: CouponType;
  slug: string;
  amount?: string;
  code?: string;
}

export interface Address {
  customerName?: string;
  phoneNumber?: string;
  country?: string;
  state?: string;
  city?: string;
  zip?: string;
  street?: string;
}

export interface GoogleMapLocation {
  lat?: number;
  lng?: number;
  street_number?: string;
  route?: string;
  street_address?: string;
  city?: string;
  state?: string;
  country?: string;
  zip?: string;
  formattedAddress?: string;
}

export type ProductColor = {
  name?: string;
  code?: string;
};

export interface CartItem {
  id: number;
  name: string;
  slug?: string;
  description?: string;
  image: string;
  color?: ProductColor | null;
  price: number;
  salePrice?: number;
  quantity: number;
  size: number;
  stock?: number;
  discount?: number;
}

export type Product = {
  id: number;
  slug?: string;
  title: string;
  description?: string;
  price: number;
  sale_price?: number;
  thumbnail: string;
  colors?: ProductColor[];
  sizes?: number[];
  base64?: string;
};
 
export type PosProduct = {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  salePrice: number;
  quantity: number;
  size: number;
  discount: number;
  base64?: string;
};
export interface CalendarEvent {
  id?: string;
  start: Date;
  end: Date;
  allDay?: boolean;
  title: string;
  description?: string;
  location?: string;
}
