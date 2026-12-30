import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  Tag,
  Trash2,
  Users,
  XCircle,
} from 'lucide-react';

interface AdminUser {
  id: string;
  email: string;
  firstLoginAt: string;
  lastLoginAt: string;
  loginCount: number;
  userAgent?: string;
}

interface AdminOrderItem {
  id: string;
  name: string;
  variant: string;
  quantity: number;
  unitPriceUsd: number;
}

interface AdminCustomer {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  notes?: string;
}

interface AdminOrder {
  id: string;
  receipt: string;
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  status: 'pending' | 'paid_verified' | 'failed';
  razorpayVerified: boolean;
  amountPaise: number;
  amountInr: number;
  currency: string;
  displayCurrency: string;
  displaySubtotal: number;
  couponCode?: string | null;
  discountInr?: number;
  items: AdminOrderItem[];
  customer: AdminCustomer;
  failureReason: string | null;
  createdAt: string;
  verifiedAt: string | null;
  failedAt?: string | null;
}

interface AdminTicket {
  id: string;
  ticketId: string;
  topic: string;
  name: string;
  email: string;
  phone?: string;
  orderRef?: string;
  message: string;
  createdAt: string;
}

interface AdminCoupon {
  id: string;
  code: string;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  minOrderInr: number;
  maxUses: number | null;
  usedCount: number;
  active: boolean;
  createdAt: string;
}

interface DashboardData {
  storageMode?: 'postgres' | 'local-file';
  stats: {
    totalUsers: number;
    totalCheckouts: number;
    verifiedOrders: number;
    pendingOrFailed: number;
    totalTickets?: number;
    activeCoupons?: number;
    totalRevenueInr: number;
  };
  users: AdminUser[];
  orders: AdminOrder[];
  verifiedOrders: AdminOrder[];
  tickets?: AdminTicket[];
  coupons?: AdminCoupon[];
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const TOKEN_KEY = 'cb_admin_token';

const fmtDate = (iso?: string | null) => {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
};

const formatAddress = (c: AdminCustomer) =>
  [
    c.addressLine1,
    c.addressLine2,
    `${c.city}, ${c.state} - ${c.pincode}`,
    c.country,
  ]
    .filter(Boolean)
    .join(', ');

export const AdminPage: React.FC = () => {
  const [token, setToken] = useState<string>(() => sessionStorage.getItem(TOKEN_KEY) || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [tab, setTab] = useState<'verified' | 'checkouts' | 'users' | 'tickets' | 'coupons'>('verified');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Coupon form state
  const [newCode, setNewCode] = useState('');
  const [newType, setNewType] = useState<'percent' | 'fixed'>('percent');
  const [newValue, setNewValue] = useState('');
  const [newMinOrder, setNewMinOrder] = useState('');
  const [newMaxUses, setNewMaxUses] = useState('');
  const [couponMsg, setCouponMsg] = useState<string | null>(null);
  const [couponErr, setCouponErr] = useState<string | null>(null);
  const [creatingCoupon, setCreatingCoupon] = useState(false);

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponErr(null);
    setCouponMsg(null);
    setCreatingCoupon(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/coupons`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          code: newCode.trim().toUpperCase(),
          discountType: newType,
          discountValue: Number(newValue),
          minOrderInr: newMinOrder ? Number(newMinOrder) : 0,
          maxUses: newMaxUses ? Number(newMaxUses) : null,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Could not create coupon.');
      setCouponMsg(`Coupon "${json.coupon.code}" created!`);
      setNewCode('');
      setNewValue('');
      setNewMinOrder('');
      setNewMaxUses('');
      await fetchDashboard(token);
    } catch (err) {
      setCouponErr(err instanceof Error ? err.message : 'Failed to create coupon.');
    } finally {
      setCreatingCoupon(false);
    }
  };

  const handleToggleCoupon = async (coupon: AdminCoupon) => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/coupons/${coupon.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ active: !coupon.active }),
      });
      if (res.ok) await fetchDashboard(token);
    } catch {
      // ignore
    }
  };

  const handleDeleteCoupon = async (coupon: AdminCoupon) => {
    try {
      const res = await fetch(`${API_BASE}/api/admin/coupons/${coupon.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) await fetchDashboard(token);
    } catch {
      // ignore
    }
  };

  const fetchDashboard = useCallback(
    async (activeToken: string) => {
      if (!activeToken) return;
      setLoading(true);
      setFetchError(null);
      try {
        const res = await fetch(`${API_BASE}/api/admin/dashboard`, {
          headers: { Authorization: `Bearer ${activeToken}` },
        });
        if (res.status === 401) {
          sessionStorage.removeItem(TOKEN_KEY);
          setToken('');
          setData(null);
          setAuthError('Session expired. Please log in again.');
          return;
        }
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error || 'Failed to load dashboard.');
        setData(json as DashboardData);
      } catch (err) {
        setFetchError(err instanceof Error ? err.message : 'Unable to reach admin API.');
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (token) {
      fetchDashboard(token);
    }
  }, [token, fetchDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoggingIn(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.token) {
        throw new Error(json.error || 'Invalid credentials.');
      }
      sessionStorage.setItem(TOKEN_KEY, json.token);
      setToken(json.token);
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken('');
    setData(null);
  };

  const copyShipping = (order: AdminOrder) => {
    const text = [
      `Order: ${order.razorpayOrderId}`,
      `Payment: ${order.razorpayPaymentId || 'N/A'}`,
      `Name: ${order.customer.fullName}`,
      `Phone: ${order.customer.phone}`,
      `Email: ${order.customer.email}`,
      `Address: ${formatAddress(order.customer)}`,
      order.customer.notes ? `Notes: ${order.customer.notes}` : '',
      `Items: ${order.items.map((i) => `${i.name} (${i.variant}) x${i.quantity}`).join('; ')}`,
    ]
      .filter(Boolean)
      .join('\n');
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(order.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const exportVerifiedCsv = () => {
    if (!data?.verifiedOrders.length) return;
    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const headers = [
      'Order ID',
      'Payment ID',
      'Amount (INR)',
      'Verified At',
      'Full Name',
      'Email',
      'Phone',
      'Address Line 1',
      'Address Line 2',
      'City',
      'State',
      'PIN',
      'Country',
      'Notes',
      'Items',
    ];
    const rows = data.verifiedOrders.map((o) =>
      [
        o.razorpayOrderId,
        o.razorpayPaymentId || '',
        o.amountInr,
        o.verifiedAt || '',
        o.customer.fullName,
        o.customer.email,
        o.customer.phone,
        o.customer.addressLine1,
        o.customer.addressLine2 || '',
        o.customer.city,
        o.customer.state,
        o.customer.pincode,
        o.customer.country,
        o.customer.notes || '',
        o.items.map((i) => `${i.name} (${i.variant}) x${i.quantity}`).join(' | '),
      ]
        .map(esc)
        .join(','),
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cryptiva-verified-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const q = query.trim().toLowerCase();

  const filteredOrders = useMemo(() => {
    const base = tab === 'verified' ? data?.verifiedOrders || [] : data?.orders || [];
    if (!q) return base;
    return base.filter((o) =>
      [
        o.razorpayOrderId,
        o.razorpayPaymentId,
        o.receipt,
        o.customer.fullName,
        o.customer.email,
        o.customer.phone,
        o.customer.city,
        o.customer.state,
        o.customer.pincode,
        o.status,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [data, tab, q]);

  const filteredUsers = useMemo(() => {
    const base = data?.users || [];
    if (!q) return base;
    return base.filter((u) => u.email.toLowerCase().includes(q));
  }, [data, q]);

  const filteredTickets = useMemo(() => {
    const base = data?.tickets || [];
    if (!q) return base;
    return base.filter((tk) =>
      [tk.ticketId, tk.topic, tk.name, tk.email, tk.phone, tk.orderRef, tk.message]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [data, q]);

  const copyTicket = (tk: AdminTicket) => {
    const text = [
      `Ticket: ${tk.ticketId}`,
      `Topic: ${tk.topic}`,
      `Name: ${tk.name}`,
      `Email: ${tk.email}`,
      tk.phone ? `Phone: ${tk.phone}` : '',
      tk.orderRef ? `Order Ref: ${tk.orderRef}` : '',
      `Message: ${tk.message}`,
    ]
      .filter(Boolean)
      .join('\n');
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(tk.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  if (!token) {
    return (
      <div className="cb-subpage" style={{ background: '#F8F7FA' }}>
        <div
          style={{
            maxWidth: 420,
            margin: '40px auto',
            background: '#FFFFFF',
            borderRadius: 16,
            padding: '36px 28px',
            boxShadow: '0 10px 30px rgba(40,26,57,0.08)',
            border: '1px solid rgba(40,26,57,0.06)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: '#281A39',
                color: '#BDE9FB',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 12,
              }}
            >
              <ShieldCheck size={24} />
            </div>
            <h1 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 6px', color: '#281A39' }}>
              Admin Panel
            </h1>
            <p style={{ margin: 0, fontSize: 14, color: '#5C5168' }}>
              Sign in to view user logins, checkouts, and verified Razorpay orders.
            </p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                style={{
                  width: '100%',
                  height: 42,
                  padding: '0 12px',
                  borderRadius: 8,
                  border: '1px solid #C3BFC7',
                  fontSize: 14.5,
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                style={{
                  width: '100%',
                  height: 42,
                  padding: '0 12px',
                  borderRadius: 8,
                  border: '1px solid #C3BFC7',
                  fontSize: 14.5,
                }}
              />
            </div>
            {authError && (
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  background: '#FDECEC',
                  border: '1px solid #F5C2C2',
                  color: '#991B1B',
                  fontSize: 13.5,
                }}
              >
                {authError}
              </div>
            )}
            <button
              type="submit"
              className="cb-btn-primary"
              disabled={loggingIn}
              style={{ width: '100%', gap: 8, marginTop: 4 }}
            >
              {loggingIn ? <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> : <Lock size={15} />}
              <span>{loggingIn ? 'Signing in…' : 'Sign In'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="cb-subpage" style={{ background: '#F8F7FA' }}>
      <div className="cb-subpage-inner" style={{ maxWidth: 1180 }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <h1 style={{ fontSize: 'clamp(26px, 4vw, 34px)', fontWeight: 700, margin: '0 0 4px', color: '#281A39' }}>
              Cryptiva Bits Admin Panel
            </h1>
            <p style={{ margin: '0 0 8px', fontSize: 14, color: '#5C5168' }}>
              Monitor user logins, checkout attempts, and Razorpay-verified paid orders with shipping details.
            </p>
            {data?.storageMode && (
              <span
                style={{
                  display: 'inline-block',
                  padding: '3px 10px',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 700,
                  background: data.storageMode === 'postgres' ? '#EBF7EE' : '#FEF3C7',
                  color: data.storageMode === 'postgres' ? '#19703B' : '#92400E',
                }}
              >
                {data.storageMode === 'postgres'
                  ? '● Permanent Cloud Database (PostgreSQL)'
                  : '● Local Disk Storage (server/data/store.json) — add DATABASE_URL for cloud sync'}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="cb-btn-secondary"
              style={{ gap: 6, height: 38, padding: '0 14px', fontSize: 13.5 }}
              onClick={() => fetchDashboard(token)}
              disabled={loading}
            >
              <RefreshCw size={14} />
              <span>{loading ? 'Refreshing…' : 'Refresh'}</span>
            </button>
            <button
              type="button"
              className="cb-btn-secondary"
              style={{ gap: 6, height: 38, padding: '0 14px', fontSize: 13.5 }}
              onClick={exportVerifiedCsv}
              disabled={!data?.verifiedOrders.length}
            >
              <Download size={14} />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              className="cb-btn-primary"
              style={{ gap: 6, height: 38, minWidth: 'auto', padding: '0 14px', fontSize: 13.5 }}
              onClick={handleLogout}
            >
              <LogOut size={14} />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {fetchError && (
          <div
            style={{
              background: '#FDECEC',
              border: '1px solid #F5C2C2',
              color: '#991B1B',
              borderRadius: 10,
              padding: '12px 16px',
              marginBottom: 20,
              fontSize: 14,
            }}
          >
            {fetchError}
          </div>
        )}

        {/* KPI Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))',
            gap: 14,
            marginBottom: 24,
          }}
        >
          {[
            {
              label: 'Verified Revenue',
              value: `₹${(data?.stats.totalRevenueInr || 0).toLocaleString('en-IN')}`,
              accent: '#19703B',
            },
            {
              label: 'Confirmed Paid Orders',
              value: String(data?.stats.verifiedOrders ?? 0),
              accent: '#281A39',
            },
            {
              label: 'Pending / Failed Checkouts',
              value: String(data?.stats.pendingOrFailed ?? 0),
              accent: '#B45309',
            },
            {
              label: 'Logged-in Users',
              value: String(data?.stats.totalUsers ?? 0),
              accent: '#281A39',
            },
            {
              label: 'Support Messages',
              value: String(data?.stats.totalTickets ?? data?.tickets?.length ?? 0),
              accent: '#281A39',
            },
            {
              label: 'Active Coupons',
              value: String(data?.stats.activeCoupons ?? 0),
              accent: '#19703B',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: '#FFFFFF',
                borderRadius: 14,
                padding: '18px 20px',
                border: '1px solid rgba(40,26,57,0.06)',
                boxShadow: '0 4px 14px rgba(40,26,57,0.04)',
              }}
            >
              <div style={{ fontSize: 12.5, fontWeight: 600, color: '#5C5168', marginBottom: 6 }}>
                {stat.label}
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: stat.accent }}>{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Tabs & Search */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginBottom: 18,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[
              { id: 'verified' as const, label: `Confirmed Orders (${data?.stats.verifiedOrders ?? 0})` },
              { id: 'checkouts' as const, label: `All Checkouts (${data?.stats.totalCheckouts ?? 0})` },
              { id: 'users' as const, label: `User Logins (${data?.stats.totalUsers ?? 0})` },
              { id: 'tickets' as const, label: `Support Messages (${data?.stats.totalTickets ?? data?.tickets?.length ?? 0})` },
              { id: 'coupons' as const, label: `Coupons (${data?.coupons?.length ?? 0})` },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  style={{
                    padding: '9px 16px',
                    borderRadius: 999,
                    border: active ? '1px solid #281A39' : '1px solid #D5D1DC',
                    background: active ? '#281A39' : '#FFFFFF',
                    color: active ? '#FFFFFF' : '#281A39',
                    fontSize: 13.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div style={{ position: 'relative', minWidth: 'min(260px, 100%)' }}>
            <Search
              size={15}
              color="#72706B"
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, order ID, PIN…"
              style={{
                width: '100%',
                height: 38,
                padding: '0 12px 0 34px',
                borderRadius: 999,
                border: '1px solid #D5D1DC',
                background: '#FFFFFF',
                fontSize: 13.5,
              }}
            />
          </div>
        </div>

        {/* Orders View (Confirmed / All Checkouts) */}
        {(tab === 'verified' || tab === 'checkouts') && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {filteredOrders.length === 0 ? (
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: 14,
                  padding: '44px 24px',
                  textAlign: 'center',
                  color: '#5C5168',
                  border: '1px solid rgba(40,26,57,0.06)',
                }}
              >
                {tab === 'verified'
                  ? 'No Razorpay-verified paid orders yet.'
                  : 'No checkout records found.'}
              </div>
            ) : (
              filteredOrders.map((order) => {
                const isVerified = order.status === 'paid_verified' && order.razorpayVerified;
                const isFailed = order.status === 'failed';
                return (
                  <div
                    key={order.id}
                    style={{
                      background: '#FFFFFF',
                      borderRadius: 14,
                      padding: '20px 22px',
                      border: isVerified
                        ? '1px solid #B7E1C4'
                        : isFailed
                          ? '1px solid #F5C2C2'
                          : '1px solid #EAE6EE',
                      boxShadow: '0 4px 14px rgba(40,26,57,0.04)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                        paddingBottom: 12,
                        marginBottom: 14,
                        borderBottom: '1px solid #F0EDF4',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            padding: '4px 10px',
                            borderRadius: 999,
                            fontSize: 12,
                            fontWeight: 700,
                            background: isVerified ? '#EBF7EE' : isFailed ? '#FDECEC' : '#FEF3C7',
                            color: isVerified ? '#19703B' : isFailed ? '#991B1B' : '#92400E',
                          }}
                        >
                          {isVerified ? (
                            <CheckCircle2 size={14} />
                          ) : isFailed ? (
                            <XCircle size={14} />
                          ) : (
                            <Clock size={14} />
                          )}
                          {isVerified
                            ? 'PAID & VERIFIED BY RAZORPAY'
                            : isFailed
                              ? 'PAYMENT FAILED'
                              : 'PENDING PAYMENT'}
                        </span>
                        <span style={{ fontSize: 13.5, fontWeight: 700, color: '#281A39' }}>
                          ₹{order.amountInr.toLocaleString('en-IN')} {order.currency}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 12.5, color: '#5C5168' }}>
                          {isVerified ? `Verified: ${fmtDate(order.verifiedAt)}` : `Created: ${fmtDate(order.createdAt)}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyShipping(order)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            padding: '5px 10px',
                            borderRadius: 6,
                            border: '1px solid #D5D1DC',
                            background: '#FFFFFF',
                            fontSize: 12,
                            fontWeight: 600,
                            cursor: 'pointer',
                            color: '#281A39',
                          }}
                        >
                          <Copy size={13} />
                          {copiedId === order.id ? 'Copied!' : 'Copy Details'}
                        </button>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))',
                        gap: 18,
                        fontSize: 13.5,
                        lineHeight: 1.6,
                        color: '#463A55',
                      }}
                    >
                      {/* Customer & Shipping */}
                      <div>
                        <div style={{ fontWeight: 700, color: '#281A39', marginBottom: 4 }}>
                          Customer &amp; Shipping Details
                        </div>
                        <div><strong>{order.customer.fullName}</strong></div>
                        <div>{order.customer.email}</div>
                        <div>{order.customer.phone}</div>
                        <div style={{ marginTop: 4 }}>{formatAddress(order.customer)}</div>
                        {order.customer.notes && (
                          <div style={{ marginTop: 4, fontStyle: 'italic', color: '#5C5168' }}>
                            Note: {order.customer.notes}
                          </div>
                        )}
                      </div>

                      {/* Items & Razorpay IDs */}
                      <div>
                        <div style={{ fontWeight: 700, color: '#281A39', marginBottom: 4 }}>
                          Items Ordered
                        </div>
                        <ul style={{ margin: '0 0 10px', paddingLeft: 18 }}>
                          {order.items.map((it, idx) => (
                            <li key={`${it.id}-${idx}`}>
                              {it.name} — {it.variant} × <strong>{it.quantity}</strong>
                            </li>
                          ))}
                        </ul>
                        <div style={{ fontSize: 12.5, wordBreak: 'break-all', color: '#5C5168' }}>
                          <div><strong>Razorpay Order ID:</strong> {order.razorpayOrderId}</div>
                          <div><strong>Razorpay Payment ID:</strong> {order.razorpayPaymentId || '—'}</div>
                          <div><strong>Receipt:</strong> {order.receipt}</div>
                          {order.couponCode && (
                            <div style={{ color: '#19703B', marginTop: 4 }}>
                              <strong>Coupon:</strong> {order.couponCode} (−₹{Number(order.discountInr || 0).toLocaleString('en-IN')})
                            </div>
                          )}
                          {order.failureReason && (
                            <div style={{ color: '#991B1B', marginTop: 4 }}>
                              <strong>Failure Reason:</strong> {order.failureReason}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Coupons Management View */}
        {tab === 'coupons' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* Create Coupon Form */}
            <form
              onSubmit={handleCreateCoupon}
              style={{
                background: '#FFFFFF',
                borderRadius: 14,
                padding: '22px 24px',
                border: '1px solid #EAE6EE',
                boxShadow: '0 4px 14px rgba(40,26,57,0.04)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <Tag size={18} color="#281A39" />
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#281A39' }}>
                  Create New Coupon Code
                </h2>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(160px, 100%), 1fr))',
                  gap: 12,
                  alignItems: 'end',
                }}
              >
                <div>
                  <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                    Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                    placeholder="e.g. SAVE10"
                    style={{ width: '100%', height: 38, padding: '0 10px', borderRadius: 6, border: '1px solid #C3BFC7', textTransform: 'uppercase' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                    Discount Type *
                  </label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value === 'fixed' ? 'fixed' : 'percent')}
                    style={{ width: '100%', height: 38, padding: '0 10px', borderRadius: 6, border: '1px solid #C3BFC7', background: '#FFFFFF' }}
                  >
                    <option value="percent">% Off (Percentage)</option>
                    <option value="fixed">₹ Off (Flat Amount)</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                    {newType === 'percent' ? 'Percent (1–99) *' : 'Amount (₹) *'}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={newType === 'percent' ? 99 : undefined}
                    step="1"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    placeholder={newType === 'percent' ? '10' : '500'}
                    style={{ width: '100%', height: 38, padding: '0 10px', borderRadius: 6, border: '1px solid #C3BFC7' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                    Min Order ₹ (optional)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="1"
                    value={newMinOrder}
                    onChange={(e) => setNewMinOrder(e.target.value)}
                    placeholder="0"
                    style={{ width: '100%', height: 38, padding: '0 10px', borderRadius: 6, border: '1px solid #C3BFC7' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                    Max Uses (optional)
                  </label>
                  <input
                    type="number"
                    min={1}
                    step="1"
                    value={newMaxUses}
                    onChange={(e) => setNewMaxUses(e.target.value)}
                    placeholder="Unlimited"
                    style={{ width: '100%', height: 38, padding: '0 10px', borderRadius: 6, border: '1px solid #C3BFC7' }}
                  />
                </div>
                <button
                  type="submit"
                  className="cb-btn-primary"
                  disabled={creatingCoupon}
                  style={{ height: 38, minWidth: 'auto', padding: '0 16px', fontSize: 13.5 }}
                >
                  {creatingCoupon ? 'Creating…' : 'Create Coupon'}
                </button>
              </div>
              {couponErr && (
                <div style={{ marginTop: 10, color: '#991B1B', fontSize: 13 }}>{couponErr}</div>
              )}
              {couponMsg && (
                <div style={{ marginTop: 10, color: '#19703B', fontSize: 13, fontWeight: 600 }}>{couponMsg}</div>
              )}
            </form>

            {/* Coupons List */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 14,
                border: '1px solid rgba(40,26,57,0.06)',
                boxShadow: '0 4px 14px rgba(40,26,57,0.04)',
                overflowX: 'auto',
              }}
            >
              {!data?.coupons?.length ? (
                <div style={{ padding: '44px 24px', textAlign: 'center', color: '#5C5168' }}>
                  No coupon codes created yet. Create one above!
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                  <thead>
                    <tr style={{ background: '#F8F6FB', textAlign: 'left', color: '#281A39' }}>
                      <th style={{ padding: '12px 16px', fontWeight: 700 }}>Code</th>
                      <th style={{ padding: '12px 16px', fontWeight: 700 }}>Discount</th>
                      <th style={{ padding: '12px 16px', fontWeight: 700 }}>Min Order</th>
                      <th style={{ padding: '12px 16px', fontWeight: 700 }}>Usage</th>
                      <th style={{ padding: '12px 16px', fontWeight: 700 }}>Status</th>
                      <th style={{ padding: '12px 16px', fontWeight: 700 }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.coupons.map((c) => (
                      <tr key={c.id} style={{ borderTop: '1px solid #F0EDF4' }}>
                        <td style={{ padding: '12px 16px', fontWeight: 800, color: '#281A39' }}>
                          {c.code}
                        </td>
                        <td style={{ padding: '12px 16px', fontWeight: 600, color: '#19703B' }}>
                          {c.discountType === 'percent'
                            ? `${c.discountValue}% off`
                            : `₹${c.discountValue.toLocaleString('en-IN')} off`}
                        </td>
                        <td style={{ padding: '12px 16px', color: '#5C5168' }}>
                          {c.minOrderInr > 0 ? `₹${c.minOrderInr.toLocaleString('en-IN')}` : 'None'}
                        </td>
                        <td style={{ padding: '12px 16px', color: '#5C5168' }}>
                          {c.usedCount} / {c.maxUses ?? '∞'}
                        </td>
                        <td style={{ padding: '12px 16px' }}>
                          <span
                            style={{
                              padding: '3px 10px',
                              borderRadius: 999,
                              fontSize: 12,
                              fontWeight: 700,
                              background: c.active ? '#EBF7EE' : '#F3F4F6',
                              color: c.active ? '#19703B' : '#6B7280',
                            }}
                          >
                            {c.active ? 'Active' : 'Disabled'}
                          </span>
                        </td>
                        <td style={{ padding: '12px 16px', display: 'flex', gap: 8 }}>
                          <button
                            type="button"
                            onClick={() => handleToggleCoupon(c)}
                            style={{
                              padding: '5px 10px',
                              borderRadius: 6,
                              border: '1px solid #D5D1DC',
                              background: '#FFFFFF',
                              fontSize: 12,
                              fontWeight: 600,
                              cursor: 'pointer',
                            }}
                          >
                            {c.active ? 'Disable' : 'Enable'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCoupon(c)}
                            aria-label={`Delete ${c.code}`}
                            style={{
                              padding: '5px 8px',
                              borderRadius: 6,
                              border: '1px solid #F5C2C2',
                              background: '#FDECEC',
                              color: '#991B1B',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Support Messages View */}
        {tab === 'tickets' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {filteredTickets.length === 0 ? (
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: 14,
                  padding: '44px 24px',
                  textAlign: 'center',
                  color: '#5C5168',
                  border: '1px solid rgba(40,26,57,0.06)',
                }}
              >
                No support messages received yet.
              </div>
            ) : (
              filteredTickets.map((tk) => (
                <div
                  key={tk.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: 14,
                    padding: '20px 22px',
                    border: '1px solid #EAE6EE',
                    boxShadow: '0 4px 14px rgba(40,26,57,0.04)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      paddingBottom: 10,
                      marginBottom: 12,
                      borderBottom: '1px solid #F0EDF4',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: 999,
                          fontSize: 12,
                          fontWeight: 700,
                          background: '#F3EFF8',
                          color: '#281A39',
                        }}
                      >
                        {tk.ticketId}
                      </span>
                      <span style={{ fontSize: 13.5, fontWeight: 700, color: '#281A39' }}>
                        {tk.topic}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 12.5, color: '#5C5168' }}>
                        {fmtDate(tk.createdAt)}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyTicket(tk)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          padding: '5px 10px',
                          borderRadius: 6,
                          border: '1px solid #D5D1DC',
                          background: '#FFFFFF',
                          fontSize: 12,
                          fontWeight: 600,
                          cursor: 'pointer',
                          color: '#281A39',
                        }}
                      >
                        <Copy size={13} />
                        {copiedId === tk.id ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <div style={{ fontSize: 13.5, color: '#463A55', lineHeight: 1.65 }}>
                    <div>
                      <strong>{tk.name}</strong> ·{' '}
                      <a href={`mailto:${tk.email}`} style={{ textDecoration: 'underline', color: '#281A39' }}>
                        {tk.email}
                      </a>
                      {tk.phone ? ` · ${tk.phone}` : ''}
                      {tk.orderRef ? ` · Order Ref: ${tk.orderRef}` : ''}
                    </div>
                    <div
                      style={{
                        marginTop: 10,
                        background: '#F8F7FA',
                        borderRadius: 8,
                        padding: '12px 14px',
                        whiteSpace: 'pre-wrap',
                        color: '#281A39',
                      }}
                    >
                      {tk.message}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* User Logins View */}
        {tab === 'users' && (
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 14,
              border: '1px solid rgba(40,26,57,0.06)',
              boxShadow: '0 4px 14px rgba(40,26,57,0.04)',
              overflowX: 'auto',
            }}
          >
            <div style={{ padding: '14px 20px', borderBottom: '1px solid #EAE6EE', fontSize: 12.5, color: '#5C5168', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Users size={15} />
              <span>For security, passwords are never stored. Only login email and activity timestamps are recorded.</span>
            </div>
            {filteredUsers.length === 0 ? (
              <div style={{ padding: '44px 24px', textAlign: 'center', color: '#5C5168' }}>
                No user logins recorded yet.
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ background: '#F8F6FB', textAlign: 'left', color: '#281A39' }}>
                    <th style={{ padding: '12px 18px', fontWeight: 700 }}>Email</th>
                    <th style={{ padding: '12px 18px', fontWeight: 700 }}>Logins</th>
                    <th style={{ padding: '12px 18px', fontWeight: 700 }}>First Login</th>
                    <th style={{ padding: '12px 18px', fontWeight: 700 }}>Last Login</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id} style={{ borderTop: '1px solid #F0EDF4' }}>
                      <td style={{ padding: '12px 18px', fontWeight: 600, color: '#281A39' }}>{u.email}</td>
                      <td style={{ padding: '12px 18px' }}>{u.loginCount}</td>
                      <td style={{ padding: '12px 18px', color: '#5C5168' }}>{fmtDate(u.firstLoginAt)}</td>
                      <td style={{ padding: '12px 18px', color: '#5C5168' }}>{fmtDate(u.lastLoginAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
