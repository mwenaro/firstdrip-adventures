import { useCallback, useEffect, useMemo, useState } from "react";

export interface Payment {
  _id: string;
  amount: number;
  currency: string;
  status: string;
  tourId: string;
  customerEmail: string;
  createdAt: string;
  stripePaymentIntentId: string;
  reference?: string;
  method?: string;
}

export function usePayments(initialPerPage = 10) {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState<number>(initialPerPage);

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/v1/payment");
      if (!response.ok) throw new Error("Failed to fetch payments");
      const data = await response.json();
      const normalized: Payment[] = (data.payments || []).map((p: any) => ({
        _id: p._id || p.id || String(Math.random()),
        amount: Number(p.amount || p.total || 0),
        currency: (p.currency || "usd").toString(),
        status: p.status || p.payment_status || "unknown",
        tourId: p.tourId || p.tour || p.tour_id || "-",
        customerEmail: p.customerEmail || p.email || p.customer?.email || "-",
        createdAt: p.createdAt || p.created_at || new Date().toISOString(),
        stripePaymentIntentId: p.stripePaymentIntentId || p.paymentIntent || p.intent || "",
        reference: p.reference || p.ref || "",
        method: p.method || p.payment_method || p.gateway || "",
      }));
      setPayments(normalized);
      setError(null);
    } catch (err: any) {
      setError(err?.message || String(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  const filteredPaymentsAll = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = payments.slice();
    if (statusFilter !== "all") {
      list = list.filter((p) => (p.status || "").toLowerCase() === statusFilter.toLowerCase());
    }
    if (q) {
      list = list.filter((p) => {
        return (
          (p.customerEmail || "").toLowerCase().includes(q) ||
          (p.tourId || "").toLowerCase().includes(q) ||
          (p.reference || "").toLowerCase().includes(q) ||
          (p.stripePaymentIntentId || "").toLowerCase().includes(q)
        );
      });
    }

    list.sort((a: any, b: any) => {
      const A = a[sortBy];
      const B = b[sortBy];
      if (sortBy === "amount") {
        return sortDir === "asc" ? A - B : B - A;
      }
      if (sortBy === "createdAt") {
        return sortDir === "asc" ? new Date(A).getTime() - new Date(B).getTime() : new Date(B).getTime() - new Date(A).getTime();
      }
      const aS = (A || "").toString().toLowerCase();
      const bS = (B || "").toString().toLowerCase();
      if (aS < bS) return sortDir === "asc" ? -1 : 1;
      if (aS > bS) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return list;
  }, [payments, search, statusFilter, sortBy, sortDir]);

  const paginated = useMemo(() => {
    const start = (page - 1) * perPage;
    return filteredPaymentsAll.slice(start, start + perPage);
  }, [filteredPaymentsAll, page, perPage]);

  const setSort = useCallback((column: string) => {
    if (sortBy === column) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortBy(column);
      setSortDir("desc");
    }
  }, [sortBy]);

  function formatCurrency(amount: number, currency?: string) {
    try {
      return new Intl.NumberFormat(undefined, { style: 'currency', currency: (currency || 'USD').toUpperCase() }).format(amount);
    } catch {
      return `${amount.toFixed(2)} ${currency?.toUpperCase() || ''}`;
    }
  }

  function badgeClass(status?: string) {
    const s = (status || '').toLowerCase();
    if (s === 'succeeded' || s === 'success' || s === 'paid') return 'bg-green-100 text-green-800';
    if (s === 'pending') return 'bg-yellow-100 text-yellow-800';
    if (s === 'failed' || s === 'error') return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
  }

  function exportCSV(rows: Payment[], filename = 'export.csv') {
    if (!rows || rows.length === 0) return;
    const keys = ['_id','createdAt','amount','currency','method','reference','customerEmail','status','tourId','stripePaymentIntentId'];
    const header = keys.join(',') + '\n';
    const lines = rows.map(r => keys.map(k => {
      const v = (r as any)[k];
      if (v == null) return '';
      return '"' + String(v).replace(/"/g, '""') + '"';
    }).join(',')).join('\n');
    const csv = header + lines;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return {
    payments,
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
    fetchPayments,
    formatCurrency,
    badgeClass,
    exportCSV,
  } as const;
}

export default usePayments;
