"use client";

import Pagination from "@/components/product/Pagination";
import ProductFilter from "@/components/product/ProductFilter";
import ProductCard from "@/components/product/ProductCard";
import ProductGrid from "@/components/product/ProductGrid";
import Spinner from "@/components/ui/Spinner";
import { useProducts } from "@/hooks/useProducts";
import { useState } from "react";

export default function ProductsPage() {
  const {
    products,
    total,
    loading,
    error,
    categories,
    page,
    setPage,
    setSearch,
    selectedCategories,
    setSelectedCategories,
    totalPages,
  } = useProducts();

  const [searchInput, setSearchInput] = useState("");
  const [pendingCategories, setPendingCategories] = useState<string[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);

  const handleSearchChange = (val: string) => {
    setSearchInput(val);
    setSearch(val);
    setPage(1);
  };

  const handleFilter = () => {
    setSelectedCategories(pendingCategories);
    setPage(1);
    setFilterOpen(false);
  };

  const handleToggleCategory = (slug: string) => {
    setPendingCategories((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] md:min-h-[calc(100vh-92px)]">

      {/* Mobil filtre drawer */}
      {filterOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFilterOpen(false)} />
          <div className="relative w-72 bg-white h-full overflow-y-auto p-6 shadow-xl">
            <button
              onClick={() => setFilterOpen(false)}
              className="mb-4 text-gray-500 hover:text-gray-800 text-sm flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Kapat
            </button>
            <ProductFilter
              categories={categories}
              pendingCategories={pendingCategories}
              onToggleCategory={handleToggleCategory}
              onFilter={handleFilter}
              searchInput={searchInput}
              onSearchChange={handleSearchChange}
              onSearchSubmit={(e) => e.preventDefault()}
            />
          </div>
        </div>
      )}

      {/* Masaüstü sidebar */}
      <div className="hidden md:block">
        <div className="p-8">
          <ProductFilter
            categories={categories}
            pendingCategories={pendingCategories}
            onToggleCategory={handleToggleCategory}
            onFilter={handleFilter}
            searchInput={searchInput}
            onSearchChange={handleSearchChange}
            onSearchSubmit={(e) => e.preventDefault()}
          />
        </div>
      </div>

      {/* Ana içerik */}
      <main className="flex-1 p-4 md:p-8">

        {/* Mobil üst bar — search + filtre butonu */}
        <div className="flex md:hidden items-center gap-3 mb-4">
          <div className="flex-1 h-10 flex items-center gap-2 border border-[#E2E8F0] rounded-lg px-3 bg-white">
            <svg className="w-4 h-4 text-[#94A3B8] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Ürün ara..."
              className="flex-1 bg-transparent text-sm text-gray-600 placeholder:text-[#94A3B8] focus:outline-none"
            />
          </div>
          <button
            onClick={() => setFilterOpen(true)}
            className="h-10 px-4 bg-[#1E293B] text-white text-sm font-medium rounded-lg flex items-center gap-2 shrink-0"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
            Filtrele
          </button>
        </div>

        <p className="text-sm text-gray-600 mb-4 md:mb-6">
          <span className="font-semibold text-gray-900">{total}</span> ürün listeleniyor
        </p>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-md">
            {error}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 md:hidden">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="hidden md:block">
              <ProductGrid products={products} />
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={(p) => {
                  setPage(p);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}