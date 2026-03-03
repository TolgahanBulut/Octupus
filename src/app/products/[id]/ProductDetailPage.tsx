"use client";

import Spinner from "@/components/ui/Spinner";
import { useCart } from "@/context/CartContext";
import { getComments, getProductById } from "@/lib/api";
import type { Product } from "@/types/product";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Comment {
  id: number;
  body: string;
  likes: number;
  user: {
    id: number;
    username: string;
    fullName: string;
  };
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-5 h-4.5 shrink-0 ${star <= Math.round(rating) ? "text-[#FFC700]" : "text-gray-300"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const DUMMY_COLORS = ["Silver", "Black"];
const DUMMY_FEATURES = [
  { title: "Ürün Özellik 1", desc: "Lorem Ipsum Dolar Sit Amet" },
  { title: "Ürün Özellik 2", desc: "Lorem Ipsum Dolar Sit Amet" },
  { title: "Ürün Özellik 3", desc: "Lorem Ipsum Dolar Sit Amet" },
  { title: "Ürün Özellik 4", desc: "Lorem Ipsum Dolar Sit Amet" },
];

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("Black");
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [showAllComments, setShowAllComments] = useState(false);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [prod, comms] = await Promise.all([
          getProductById(Number(id)),
          getComments(Number(id)),
        ]);
        setProduct(prod);
        setComments(comms.comments);
      } catch {
        setError("Ürün yüklenirken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    setAdding(true);
    try {
      await addItem(product.id, product.title, product.price, product.thumbnail);
    } finally {
      setAdding(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-[calc(100vh-92px)]">
        <Spinner size="lg" />
      </div>
    );

  if (error || !product)
    return (
      <div className="p-8 text-center text-red-500">
        {error || "Ürün bulunamadı."}
        <div className="mt-4">
          <Link href="/products" className="text-[#00B500] hover:underline text-sm">
            ← Ürünlere dön
          </Link>
        </div>
      </div>
    );

  const images = product.images?.length ? product.images : [product.thumbnail];
  const visibleComments = showAllComments ? comments : comments.slice(0, 2);

  return (
    <div className="pb-25 md:pb-25 bg-white min-h-screen">

      {/* Geri butonu */}
      <div className="px-4 md:px-20 pt-6 md:pt-8 pb-0">
        <Link href="/products" className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Ürün listesi
        </Link>
      </div>

      {/* Ana içerik */}
      <div className="px-4 md:px-20 pt-6 flex flex-col md:flex-row md:gap-10.5 items-start">

        {/* Sol: Görsel */}
        <div className="w-full md:w-117.75 shrink-0 mb-6 md:mb-0">
          <div className="h-72 md:h-146.75 bg-[#F2F2F2] rounded-lg relative overflow-hidden">
            <Image
              src={images[selectedImage] || product.thumbnail}
              alt={product.title}
              fill
              className="object-contain p-4 md:p-8"
              sizes="(max-width: 768px) 100vw, 471px"
            />
          </div>
          <div className="flex gap-3 mt-3">
            {images.slice(0, 3).map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`flex-1 md:w-[143.6px] h-20 md:h-25 relative overflow-hidden bg-[#F2F2F2] rounded transition-all duration-200 ${
                  selectedImage === i
                    ? "border-[1.5px] border-black opacity-100"
                    : "border-[1.5px] border-transparent hover:border-gray-300 opacity-30 hover:opacity-60"
                }`}
              >
                <Image src={img} alt={`${product.title} ${i + 1}`} fill className="object-contain p-2" sizes="144px" />
              </button>
            ))}
          </div>
        </div>

        {/* Sağ: Detaylar */}
        <div className="w-full md:w-191.75 flex flex-col gap-8 md:gap-14">

          <div>
            <h1 className="font-poppins font-bold text-2xl md:text-[40px] leading-tight md:leading-[1.38] text-black mb-3">
              {product.title}
            </h1>
            <p className="font-poppins font-normal text-base md:text-[20px] leading-normal text-[#888888]">
              {product.description}
            </p>
          </div>

          {/* Renk */}
          <div className="flex flex-col gap-2">
            <h3 className="font-poppins font-bold text-base leading-[1.38] text-black">Renk Seç</h3>
            <div className="flex gap-3 md:gap-5 flex-wrap">
              {DUMMY_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`h-11 px-4 md:w-36.25 md:h-11.25 flex items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-all ${
                    selectedColor === color
                      ? "border-black bg-white text-black shadow-[0px_5px_10px_0px_#0000001A]"
                      : "border-gray-200 text-gray-500 hover:border-gray-400"
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full shrink-0 ${color === "Black" ? "bg-[#1a1a1a]" : "bg-[#C0C0C0]"}`} />
                  {color}
                  {selectedColor === color && (
                    <svg className="w-4 h-4 text-[#00B500] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Özellik */}
          <div>
            <h3 className="font-poppins font-bold text-base leading-[1.38] text-black mb-4">Özellik Seç</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-fit">
              {DUMMY_FEATURES.map((feat, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedFeature(i)}
                  className={` w-47.25 h-25 rounded-lg p-3 text-left transition-colors shadow-[0px_5px_10px_0px_#0000001A] ${
                    selectedFeature === i ? "border border-black bg-white" : "border-[0.5px] border-[#C0C0C0]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-poppins font-medium text-[14.08px] leading-[1.38] ${selectedFeature === i ? "text-black" : "text-[#8D8D8D]"}`}>
                      {feat.title}
                    </span>
                    {selectedFeature === i && (
                      <svg className="w-4 h-4 text-[#00B500] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <p className={`font-poppins font-medium text-[14.08px] leading-[1.05] ${selectedFeature === i ? "text-[#1E1E21]" : "text-[#C0C0C0]"}`}>
                    {feat.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Yorumlar */}
          <div>
            <h3 className="font-poppins font-bold text-base leading-[1.38] text-black mb-4">Ürün Yorumları</h3>
            {comments.length === 0 ? (
              <p className="font-poppins text-sm text-[#888888]">Henüz yorum yapılmamış.</p>
            ) : (
              <div className="space-y-5">
                {visibleComments.map((comment) => (
                  <div key={comment.id}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-roboto font-medium text-base md:text-[18px] leading-[1.45] text-black">
                        {comment.user.fullName}
                      </span>
                      <StarRating rating={4} />
                    </div>
                    <p className="font-roboto font-normal text-base md:text-[18px] leading-normal text-black">
                      {comment.body.slice(0, 150)}...
                    </p>
                  </div>
                ))}
                {!showAllComments && comments.length > 2 && (
                  <button
                    onClick={() => setShowAllComments(true)}
                    className="h-11 bg-[#1E293B] hover:bg-[#0F172A] text-white text-sm font-medium leading-6 text-center rounded-lg py-2.5 px-6 transition-colors"
                  >
                    Tümünü Gör
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky alt bar */}
      <div className="fixed bottom-0 left-0 right-0 h-16 md:h-25 bg-white border-t border-[#C1C1C1] flex items-center z-40 px-4 md:pl-9.5 md:pr-5.75">
        <div className="flex items-center gap-3 md:gap-8 flex-1 min-w-0">
          <span className="font-poppins font-bold text-sm md:text-[22px] leading-none tracking-[0.01em] text-black shrink-0">
            Sipariş Özeti
          </span>
          <div className="w-px md:h-25 self-stretch bg-[#E2E8F0] shrink-0" />
          <div className="min-w-0 hidden sm:block">
            <p className="font-poppins font-bold text-sm md:text-[18px] leading-[1.38] text-black truncate">
              {product.title}
            </p>
            <p className="font-poppins font-normal text-xs md:text-base leading-[1.38] text-[#888888] truncate">
              {product.description}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 md:gap-4 shrink-0">
          <span className="font-poppins font-medium text-lg md:text-[34px] leading-[1.38] text-black">
            ${product.price.toLocaleString()}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={adding}
            className="h-10 md:h-11 bg-[#00B500] hover:bg-[#009900] disabled:opacity-50 text-white text-sm font-medium rounded-lg px-4 md:px-6 transition-colors shrink-0"
          >
            {adding ? "Ekleniyor..." : "Sepete Ekle"}
          </button>
        </div>
      </div>
    </div>
  );
}