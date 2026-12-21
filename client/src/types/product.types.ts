export interface Pagination {
  currentPage: number;
  limit: number;
  totalProducts: number;
  totalPages: number;
}
export interface Product {
  readonly _id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}
export interface ProductResponse {
  message: string;
  success: boolean;
  pagination: Pagination;
  products: Product[];
}
export interface ProductStore {
  products: Product[];
  setProduct: (products: Product[]) => void;
  pagination: Pagination;
  setPagination: (pagination:Pagination) => void

}
