"use client";

import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/product";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function StarRating({ rating }: { rating: number }) {
  return (

    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className="w-5.30 h-4.5 shrink-0"
          viewBox="0 0 20 20"
          fill={star <= Math.round(rating) ? "black" : "white"}
          stroke="black"
          strokeWidth="1.5"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      await addItem(product.id, product.title, product.price, product.thumbnail);
    } finally {
      setAdding(false);
    }
  };

  return (
    // Kart 
    <div className="w-full bg-white rounded-lg overflow-hidden flex flex-col">

      {/* Görsel  */}
      <Link href={`/products/${product.id}`} className="block relative h-45.75 bg-[#F2F2F2] shrink-0 overflow-hidden">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className="object-contain p-3"
          sizes="311px"
        />
      </Link>

      {/* Alt içerik */}
      <div className="p-4 flex flex-col gap-4 flex-1 bg-[#F8FAFC]">

        {/* Açıklama kısmı */}
        <div className="flex flex-col gap-1">
          {/* Ürün adı */}
          <h3 className="font-poppins font-normal text-base leading-none tracking-[0.01em] text-black line-clamp-1">
            {product.title}
          </h3>
          {/* Kategori  */}
          <p className="font-poppins font-normal text-base leading-none tracking-[0.01em] text-[#626262] capitalize">
            {product.category}
          </p>
          {/* Fiyat */}
          <p className="font-poppins font-bold text-base leading-none tracking-[0.01em] text-black">
            ${product.price.toLocaleString()}
          </p>
          {/* Yıldızlar */}
          <StarRating rating={product.rating} />
        </div>

        {/* Butonlar */}
        <div className="flex gap-2">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 h-11 border border-[#1E293B] text-[#1E293B] hover:bg-[#1E293B] hover:text-white text-sm font-medium leading-5 text-center rounded-lg py-2.5 px-3 transition-colors flex items-center justify-center"
          >
            Detaya Git
          </Link>
          <button
            onClick={handleAddToCart}
            disabled={adding}
            className="flex-1 h-11 bg-[#00B500] hover:bg-[#009900] disabled:opacity-50 text-white text-sm font-medium leading-5 text-center rounded-lg py-2.5 px-3 transition-colors"
          >
            {adding ? "Ekleniyor..." : "Sepete Ekle"}
          </button>
        </div>
      </div>
    </div>
  );
}
