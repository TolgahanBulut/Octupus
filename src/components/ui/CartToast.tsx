"use client";

import { useCart } from "@/context/CartContext";

export default function CartToast() {
  const { toast, clearToast } = useCart();

  return (
    <div
      className={`fixed top-6 right-6 z-9999 flex items-start gap-3 bg-white border border-[#E2E8F0] rounded-xl shadow-[0px_8px_24px_0px_rgba(0,0,0,0.12)] px-4 py-3.5 w-[320px] transition-all duration-300 ${
        toast ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
    >
      {/* Checkmark icon */}
      <div className="w-9 h-9 rounded-full bg-[#00B500] flex items-center justify-center shrink-0 mt-0.5">
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      {/* Text */}
      <div className="flex flex-col gap-0.5 flex-1 min-w-0">
        <p className="font-poppins font-semibold text-sm text-[#1E293B] leading-5">
          Sepete eklendi
        </p>
        {toast && (
          <p className="font-poppins font-normal text-xs text-[#64748B] leading-4 truncate">
            {toast.title} &middot; ${toast.price.toLocaleString()}
          </p>
        )}
      </div>

      {/* Close button */}
      <button
        onClick={clearToast}
        className="text-[#94A3B8] hover:text-[#64748B] transition-colors shrink-0 mt-0.5"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
