export interface AuthData {
  email: string;
  account: string;
  driveId: string;
}

export interface AuthValidationResult {
  success: boolean;
  data?: AuthData;
  error?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  status: 'SUCCESS' | 'ERROR';
  code: number;
  payload: T[];
  tm: string;
  errors: string[];
}

export interface Product {
  title: string;
  price: string;
  imageUrl: string;
  productUrl: string;
  sku: string;
}

export interface Category {
  id: string;
  name: string;
  url: string;
  children: Category[];
}

export interface Banner {
  title: string;
  imageUrl: string;
  link: string;
  filterQuery: string;
}

export interface NavigationLink {
  name: string;
  url: string;
  type: 'customer_service' | 'shopping' | 'account' | 'info' | 'language';
}
