import React from "react";

type Props = {
  payments: any[];
};

export const SummaryCards: React.FC<Props> = ({ payments }) => {
  const totalRevenue = payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  const totalBookings = payments.length;
  const successCount = payments.filter((p) => (p.status || '').toLowerCase() === 'succeeded' || (p.status || '').toLowerCase() === 'success').length;
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500 text-sm font-medium">Total Revenue</h3>
        <p className="text-2xl font-bold">${totalRevenue.toFixed(2)}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500 text-sm font-medium">Total Bookings</h3>
        <p className="text-2xl font-bold">{totalBookings}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500 text-sm font-medium">Success Rate</h3>
        <p className="text-2xl font-bold">{totalBookings > 0 ? `${Math.round((successCount / totalBookings) * 100)}%` : 'N/A'}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500 text-sm font-medium">Pending / Failed</h3>
        <p className="text-2xl font-bold">{totalBookings - successCount}</p>
      </div>
    </div>
  );
};

export default SummaryCards;
