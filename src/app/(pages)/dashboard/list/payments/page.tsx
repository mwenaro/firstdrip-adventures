// app/dashboard/page.tsx
"use client";

// no direct React hooks used here; logic moved to usePayments hook
import PageLayout from "@/components/u-dashboard/PageLayout";
import SummaryCards from "@/components/u-dashboard/SummaryCards";
import PaymentsToolbar from "@/components/u-dashboard/PaymentsToolbar";
import PaymentsTable from "@/components/u-dashboard/PaymentsTable";
import usePayments from "@/lib/hooks/usePayments";
import Pagination from "@/components/u-dashboard/Pagination";



export default function PaymentPage() {
  // usePayments hook encapsulates logic
  const {
    payments: paymentsState,
    loading,
    error,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    sortBy,
    sortDir,
    setSort,
    page,
    setPage,
    perPage,
    setPerPage,
  filteredPaymentsAll,
  paginated,
    formatCurrency,
    badgeClass,
    exportCSV,
  } = usePayments(10);

  const payments = paymentsState;

  if (loading) {
    return <div>Loading payments...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <PageLayout title="Payments" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Payments" }] }>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-start justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Payment Dashboard</h1>
            <p className="text-sm text-gray-500">Overview of recent payments and activity</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                // Export visible payments
                exportCSV(filteredPaymentsAll, "payments_export.csv");
              }}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Export CSV
            </button>
          </div>
        </div>

      {/* Summary Cards */}
      <SummaryCards payments={payments} />

      {/* Payments Toolbar */}
      <PaymentsToolbar
        search={search}
        setSearch={(s) => { setSearch(s); setPage(1); }}
        statusFilter={statusFilter}
        setStatusFilter={(s) => { setStatusFilter(s); setPage(1); }}
        perPage={perPage}
        setPerPage={(n) => { setPerPage(n); setPage(1); }}
        onExport={() => exportCSV(filteredPaymentsAll, "payments_export.csv")}
      />

      {/* Payments Table */}
      <PaymentsTable
        payments={paginated}
        formatCurrency={formatCurrency}
        badgeClass={badgeClass}
        setSort={setSort}
        sortBy={sortBy}
        sortDir={sortDir}
      />

      {/* Pagination */}
      <div>
        {/* use reusable Pagination component */}
  <Pagination page={page} total={filteredPaymentsAll.length} perPage={perPage} onPageChange={(n: number) => setPage(n)} />
      </div>

        <div className="mt-4 text-sm text-gray-500">
          Showing {payments.length} payments
        </div>
      </div>
    </PageLayout>
  );
}
