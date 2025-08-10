export interface Author {
  id: number;
  name: string;
  slug: string;
}

export interface Category {
  id: number;
  name: string;
  is_leaf: boolean;
}

export interface Seller {
  id: number;
  sku: string;
  name: string;
  link: string;
  logo: string;
  price: number;
  product_id: string;
  store_id: number;
  is_best_store: boolean;
  is_offline_installment_supported: boolean | null;
}

export interface Image {
  base_url: string;
  is_gallery: boolean;
  label: string | null;
  large_url: string;
  medium_url: string;
  position: number | null;
  small_url: string;
  thumbnail_url: string;
}

export interface QuantitySold {
  text: string;
  value: number;
}

export interface SpecificationAttribute {
  code: string;
  name: string;
  value: string;
}

export interface Specification {
  name: string;
  attributes: SpecificationAttribute[];
}

export interface BookItem {
  id: string;
  name: string;
  description: string;
  short_description: string;
  authors: Author[];
  book_cover: string | null;
  categories: Category;
  current_seller: Seller;
  images: Image[];
  list_price: number;
  original_price: number;
  quantity_sold: QuantitySold;
  rating_average: number;
  specifications: Specification[];
}

export interface GetBookListParams {
  _page?: number;
  _limit?: number;
  _sort?: string;
  _order?: 'asc' | 'desc';
}
