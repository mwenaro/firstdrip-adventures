import React from "react";

type Props = {
  search: string;
  setSearch: (s: string) => void;
  statusFilter: string;
  setStatusFilter: (s: string) => void;
  perPage: number;
  setPerPage: (n: number) => void;
  onExport: () => void;
};

export const PaymentsToolbar: React.FC<Props> = ({ search, setSearch, statusFilter, setStatusFilter, perPage, setPerPage, onExport }) => {
  return (
    <div className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div className="flex items-center gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by email, tour id, reference..."
          className="border rounded-md px-3 py-2 text-sm w-64"
        />

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="border rounded-md px-3 py-2 text-sm">
          <option value="all">All statuses</option>
          <option value="succeeded">Succeeded</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-500">Per page:</label>
        <select value={String(perPage)} onChange={(e) => setPerPage(Number(e.target.value))} className="border rounded-md px-2 py-1 text-sm">
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={25}>25</option>
        </select>

        <button onClick={onExport} className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">
          Export CSV
        </button>
      </div>
    </div>
  );
};

export default PaymentsToolbar;
