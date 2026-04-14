export interface WooImage {
  id: number;
  src: string;
  name: string;
  alt: string;
}

export interface WooCategory {
  id: number;
  name: string;
  slug: string;
  parent: number;
  description: string;
  display: string;
  image: WooImage | null;
  count: number;
}

export interface WooProductAttribute {
  id: number;
  name: string;
  slug: string;
  position: number;
  visible: boolean;
  variation: boolean;
  options: string[];
}

export interface WooProductVariation {
  id: number;
  attributes: { name: string; option: string }[];
  price: string;
  regular_price: string;
  sale_price: string;
  stock_status: "instock" | "outofstock" | "onbackorder";
}

export interface WooProduct {
  id: number;
  name: string;
  slug: string;
  type: "simple" | "variable" | "grouped" | "external";
  status: "publish" | "draft" | "pending" | "private";
  featured: boolean;
  description: string;
  short_description: string;
  sku: string;
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  stock_status: "instock" | "outofstock" | "onbackorder";
  stock_quantity: number | null;
  categories: Pick<WooCategory, "id" | "name" | "slug">[];
  images: WooImage[];
  attributes: WooProductAttribute[];
  variations: number[];
  related_ids: number[];
  average_rating: string;
  rating_count: number;
  date_created: string;
  permalink: string;
}

export interface WooCartItem {
  key: string;
  id: number;
  name: string;
  quantity: number;
  prices: {
    price: string;
    regular_price: string;
    sale_price: string;
    currency_code: string;
    currency_minor_unit: number;
  };
  images: WooImage[];
  variation: { attribute: string; value: string }[];
}

export interface WooCart {
  items: WooCartItem[];
  totals: {
    total_items: string;
    total_price: string;
    currency_code: string;
    currency_minor_unit: number;
  };
  items_count: number;
}

export interface WooBrand {
  id: number;
  name: string;
  slug: string;
  image: WooImage | null;
  count: number;
}

export interface ProductsQueryParams {
  page?: number;
  per_page?: number;
  search?: string;
  category?: string;
  tag?: string;
  orderby?: "date" | "price" | "popularity" | "rating" | "title";
  order?: "asc" | "desc";
  on_sale?: boolean;
  min_price?: string;
  max_price?: string;
  attribute?: string;
  attribute_term?: string;
}
