import React from "react";

type Props = {
  payments: any[];
  formatCurrency: (n: number, c?: string) => string;
  badgeClass: (s?: string) => string;
  setSort: (k: string) => void;
  sortBy: string;
  sortDir: string;
};

export const PaymentsTable: React.FC<Props> = ({ payments, formatCurrency, badgeClass, setSort, sortBy, sortDir }) => {
  function renderTh(key: string, label: string) {
    const isActive = sortBy === key;
    return (
      <th key={key} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
        <button onClick={() => setSort(key)} className="inline-flex items-center gap-2">
          <span>{label}</span>
          <span className="text-gray-400">{isActive ? (sortDir === "asc" ? "▲" : "▼") : ""}</span>
        </button>
      </th>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {renderTh("createdAt", "Date")}
            {renderTh("amount", "Amount")}
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reference</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {payments.map((payment) => (
            <tr key={payment._id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div className="font-medium">{new Date(payment.createdAt).toLocaleString()}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatCurrency(payment.amount, payment.currency)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payment.method || "-"}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payment.reference || payment.stripePaymentIntentId || "-"}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payment.customerEmail}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${badgeClass(payment.status)}`}>
                  {payment.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <a href={`/dashboard/payments/${payment._id}`} className="text-indigo-600 hover:text-indigo-900">View</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PaymentsTable;
