"use client";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages: (number | "...")[] = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1, 2, 3);
    if (currentPage > 4) pages.push("...");
    if (currentPage > 3 && currentPage < totalPages - 2) pages.push(currentPage);
    if (currentPage < totalPages - 3) pages.push("...");
    pages.push(totalPages);
  }

  return (

    <div className="flex items-center justify-center gap-1 mt-8">

      {/* Prev  */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-8.75 h-8 rounded-lg px-1 py-2.5 flex items-center justify-center text-xs font-bold leading-4.5 text-[#94A3B8] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
      >
        Prev
      </button>

      {pages.map((p, i) =>
        p === "..." ? (
          <span
            key={`dots-${i}`}
            className="w-8.75 h-8 flex items-center justify-center text-xs font-bold leading-4.5 text-[#1E293B]"
          >
            ...
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p as number)}
            className={`w-8.75 h-8 rounded-lg px-1 py-2.5 flex items-center justify-center text-xs font-bold leading-4.5 transition-colors ${
              p === currentPage
                ? "bg-[#00B500] text-white"
                : "bg-[#FFFFFF] text-[#1E293B] hover:bg-[#CBD5E1]"
            }`}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-8.75 h-8 rounded-lg px-1 py-2.5 flex items-center justify-center text-xs font-bold leading-4.5 text-[#1E293B] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
      >
        Next
      </button>
    </div>
  );
}
