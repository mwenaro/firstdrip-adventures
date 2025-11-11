import React from "react";

type Props = {
  page: number;
  total: number;
  perPage: number;
  onPageChange: (n: number) => void;
};

const Pagination: React.FC<Props> = ({ page, total, perPage, onPageChange }) => {
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  return (
    <div className="p-4 flex items-center justify-between">
      <div className="text-sm text-gray-500">Showing {(page-1)*perPage+1} to {Math.min(page*perPage, total)} of {total} items</div>
      <div className="flex items-center gap-2">
        <button onClick={() => onPageChange(Math.max(1, page-1))} disabled={page===1} className="px-2 py-1 border rounded disabled:opacity-50">Previous</button>
        <div className="text-sm">Page {page} / {totalPages}</div>
        <button onClick={() => onPageChange(page < totalPages ? page+1 : page)} disabled={page>=totalPages} className="px-2 py-1 border rounded disabled:opacity-50">Next</button>
      </div>
    </div>
  )
}

export default Pagination;
