import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
})=> {
  
   return (
    <div className="flex justify-center mt-6 gap-2">
      {[...Array(totalPages)].map((_, i) => (
        <button
          key={i}
          onClick={() => onPageChange(i + 1)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            currentPage === i + 1
              ? "bg-white text-yellow-500 shadow-md"
              : "bg-yellow-600 text-white hover:bg-yellow-700"
          }`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}

export default Pagination;


