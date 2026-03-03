import { API_BASE, PRODUCTS_PER_PAGE } from "./constants";
import type { Product, ProductsResponse } from "@/types/product";
import type { User as UserType } from "@/types/user";
import type { Cart as CartType } from "@/types/cart";
import type { CommentsResponse } from "@/types/comment";

async function fetchJSON<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || `HTTP ${res.status}`);
  }
  return res.json();
}

export const loginUser = (username: string, password: string) =>
  fetchJSON<UserType>(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });

export const getProducts = (limit = PRODUCTS_PER_PAGE, skip = 0) =>
  fetchJSON<ProductsResponse>(`${API_BASE}/products?limit=${limit}&skip=${skip}`);

export const searchProducts = (q: string, limit = PRODUCTS_PER_PAGE, skip = 0) =>
  fetchJSON<ProductsResponse>(
    `${API_BASE}/products/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`
  );

export const getProductsByCategory = (category: string, limit = PRODUCTS_PER_PAGE, skip = 0) =>
  fetchJSON<ProductsResponse>(
    `${API_BASE}/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`
  );

export const getProductById = (id: number) =>
  fetchJSON<Product>(`${API_BASE}/products/${id}`);

export const getCategories = () =>
  fetchJSON<{ slug: string; name: string; url: string }[]>(`${API_BASE}/products/categories`);

export const getComments = (productId: number) =>
  fetchJSON<CommentsResponse>(`${API_BASE}/comments/post/${productId}`);

export const addToCart = (userId: number, productId: number, quantity = 1) =>
  fetchJSON<CartType>(`${API_BASE}/carts/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, products: [{ id: productId, quantity }] }),
  });
