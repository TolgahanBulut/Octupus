"use client";

import type { Category } from "@/types/product";

interface ProductFilterProps {
  categories: Category[];
  pendingCategories: string[];
  onToggleCategory: (slug: string) => void;
  onFilter: () => void;
  searchInput: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
}

export default function ProductFilter({
  categories,
  pendingCategories,
  onToggleCategory,
  onFilter,
  searchInput,
  onSearchChange,
  onSearchSubmit,
}: ProductFilterProps) {
  return (
    <aside className="w-64 shrink-0 flex flex-col gap-4">
      <form onSubmit={onSearchSubmit}>
        <div className="w-64 h-11 flex items-center gap-2 border border-[#E2E8F0] rounded-lg px-4 bg-white">
          <svg className="w-4 h-4 text-[#94A3B8] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Quick search"
            className="flex-1 bg-transparent text-sm leading-5 text-[#94A3B8] placeholder:text-[#94A3B8] focus:outline-none"
          />
        </div>
      </form>

      <div className="flex flex-col gap-4">
        <div className="mb-1 border-b-[5px] border-black">
          <h3 className="font-poppins font-bold text-[18px] leading-none tracking-[0.01em] text-black inline-block pb-1">
            Kategoriler
          </h3>
        </div>

        <div className="flex flex-col gap-4">
          {(categories ?? []).map((cat) => (
            <label key={cat.slug} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={pendingCategories.includes(cat.slug)}
                onChange={() => onToggleCategory(cat.slug)}
                className="w-4 h-4 rounded border-gray-300 text-green-500 focus:ring-green-400 shrink-0"
              />
              <span className="font-poppins font-normal text-sm leading-none text-black capitalize truncate">
                {cat.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={onFilter}
        className="w-64 h-11 bg-[#1E293B] hover:bg-[#0F172A] text-white text-sm font-medium leading-6 text-center rounded-lg py-2.5 px-6 transition-colors"
      >
        Filtrele
      </button>
    </aside>
  );
}