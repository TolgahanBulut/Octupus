import { getCategories, getProducts, searchProducts } from "@/lib/api";
import type { Category, Product } from "@/types/product";
import { useCallback, useEffect, useState } from "react";
import { PRODUCTS_PER_PAGE } from "@/lib/constants";

interface UseProductsReturn {
  products: Product[];
  total: number;
  loading: boolean;
  error: string;
  categories: Category[];
  page: number;
  setPage: (page: number) => void;
  setSearch: (search: string) => void;
  selectedCategories: string[];
  setSelectedCategories: (cats: string[]) => void;
  totalPages: number;
}

export function useProducts(): UseProductsReturn {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchAllProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      let data;
      if (debouncedSearch) {
        data = await searchProducts(debouncedSearch, 200, 0);
      } else {
        data = await getProducts(200, 0);
      }
      setAllProducts(data.products);
    } catch {
      setError("Ürünler yüklenirken bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch]);

  useEffect(() => {
    fetchAllProducts();
  }, [fetchAllProducts]);


  useEffect(() => {
    if (selectedCategories.length === 0) {
      setFilteredProducts(allProducts);
    } else {
      setFilteredProducts(
        allProducts.filter((p) => selectedCategories.includes(p.category))
      );
    }
    setPage(1);
  }, [allProducts, selectedCategories]);

  const skip = (page - 1) * PRODUCTS_PER_PAGE;
  const pagedProducts = filteredProducts.slice(skip, skip + PRODUCTS_PER_PAGE);

  return {
    products: pagedProducts,
    total: filteredProducts.length,
    loading,
    error,
    categories,
    page,
    setPage,
    setSearch,
    selectedCategories,
    setSelectedCategories,
    totalPages: Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE),
  };
}