import type {
  WooProduct,
  WooCategory,
  WooCart,
  ProductsQueryParams,
} from "@/types/woocommerce";

const API_URL = process.env.NEXT_PUBLIC_WC_API_URL || "https://elitedarts.fr";
const CONSUMER_KEY = process.env.WC_CONSUMER_KEY || "";
const CONSUMER_SECRET = process.env.WC_CONSUMER_SECRET || "";

function buildUrl(endpoint: string, params?: Record<string, string>): string {
  const url = new URL(`${API_URL}/wp-json/wc/v3${endpoint}`);
  url.searchParams.set("consumer_key", CONSUMER_KEY);
  url.searchParams.set("consumer_secret", CONSUMER_SECRET);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value) url.searchParams.set(key, value);
    });
  }
  return url.toString();
}

function storeApiUrl(endpoint: string): string {
  return `${API_URL}/wp-json/wc/store/v1${endpoint}`;
}

async function fetchApi<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`WooCommerce API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

// --- Products ---

export async function getProducts(
  params?: ProductsQueryParams
): Promise<WooProduct[]> {
  const queryParams: Record<string, string> = {};
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) queryParams[key] = String(value);
    });
  }
  return fetchApi<WooProduct[]>(buildUrl("/products", queryParams));
}

export async function getProduct(slug: string): Promise<WooProduct | null> {
  const products = await fetchApi<WooProduct[]>(
    buildUrl("/products", { slug })
  );
  return products[0] ?? null;
}

export async function getProductById(id: number): Promise<WooProduct> {
  return fetchApi<WooProduct>(buildUrl(`/products/${id}`));
}

export async function getFeaturedProducts(): Promise<WooProduct[]> {
  return fetchApi<WooProduct[]>(
    buildUrl("/products", { featured: "true", per_page: "8" })
  );
}

export async function getOnSaleProducts(): Promise<WooProduct[]> {
  return fetchApi<WooProduct[]>(
    buildUrl("/products", { on_sale: "true", per_page: "12" })
  );
}

export async function getNewProducts(): Promise<WooProduct[]> {
  return fetchApi<WooProduct[]>(
    buildUrl("/products", { orderby: "date", order: "desc", per_page: "12" })
  );
}

export async function searchProducts(query: string): Promise<WooProduct[]> {
  return fetchApi<WooProduct[]>(
    buildUrl("/products", { search: query, per_page: "10" })
  );
}

// --- Categories ---

export async function getCategories(): Promise<WooCategory[]> {
  return fetchApi<WooCategory[]>(
    buildUrl("/products/categories", { per_page: "100", orderby: "name" })
  );
}

export async function getCategory(slug: string): Promise<WooCategory | null> {
  const categories = await fetchApi<WooCategory[]>(
    buildUrl("/products/categories", { slug })
  );
  return categories[0] ?? null;
}

// --- Cart (Store API - client-side) ---

export async function getCart(): Promise<WooCart> {
  return fetchApi<WooCart>(storeApiUrl("/cart"), {
    credentials: "include",
  });
}

export async function addToCart(
  productId: number,
  quantity: number = 1
): Promise<WooCart> {
  return fetchApi<WooCart>(storeApiUrl("/cart/add-item"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: productId, quantity }),
  });
}

export async function updateCartItem(
  key: string,
  quantity: number
): Promise<WooCart> {
  return fetchApi<WooCart>(storeApiUrl("/cart/update-item"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key, quantity }),
  });
}

export async function removeCartItem(key: string): Promise<WooCart> {
  return fetchApi<WooCart>(storeApiUrl("/cart/remove-item"), {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key }),
  });
}

// --- Helpers ---

export function formatPrice(price: string): string {
  const num = parseFloat(price);
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(num);
}

export function getProductImageUrl(product: WooProduct): string {
  return product.images[0]?.src ?? "/placeholder-product.svg";
}
