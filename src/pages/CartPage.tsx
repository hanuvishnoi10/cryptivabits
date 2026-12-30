import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Lock,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CURRENCIES, useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';
import { useModals } from '../context/ModalContext';

interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  notes: string;
}

interface ConfirmedPayment {
  orderId: string;
  paymentId: string;
  amountPaise: number;
  currency: string;
  customer: ShippingDetails;
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || '';

const inputStyle: React.CSSProperties = {
  width: '100%',
  height: 40,
  padding: '0 12px',
  borderRadius: 6,
  border: '1px solid #D8D5CD',
  fontSize: 14,
  background: '#FFFFFF',
  color: '#141413',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 12.5,
  fontWeight: 600,
  color: '#3A3935',
  marginBottom: 4,
};

export const CartPage: React.FC = () => {
  const { items, subtotal, updateQty, removeItem, clearCart } = useCart();
  const { currency, formatPrice } = useCurrency();
  const { t } = useLanguage();
  const { userEmail } = useModals();

  const [confirmedPayment, setConfirmedPayment] = useState<ConfirmedPayment | null>(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(userEmail || '');
  const [phone, setPhone] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [country, setCountry] = useState('India');
  const [notes, setNotes] = useState('');

  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [paymentNotice, setPaymentNotice] = useState<string | null>(null);

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountType: 'percent' | 'fixed';
    discountValue: number;
    discountInr: number;
  } | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);

  useEffect(() => {
    if (userEmail && !email) {
      setEmail(userEmail);
    }
  }, [userEmail, email]);

  const chargeCurrency = 'INR';
  const baseAmountInr = Math.round(subtotal * CURRENCIES.INR.rate);
  const discountInr = appliedCoupon
    ? appliedCoupon.discountType === 'percent'
      ? Math.min(Math.round((baseAmountInr * appliedCoupon.discountValue) / 100), Math.max(0, baseAmountInr - 1))
      : Math.min(Math.round(appliedCoupon.discountValue), Math.max(0, baseAmountInr - 1))
    : 0;
  const amountInInr = Math.max(0, baseAmountInr - discountInr);
  const amountPaise = Math.round(amountInInr * 100);

  const handleApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError('Enter a coupon code first.');
      return;
    }
    setCouponError(null);
    setCouponLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/coupons/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, amountInr: baseAmountInr }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.valid) {
        throw new Error(json.error || 'Invalid coupon code.');
      }
      setAppliedCoupon({
        code: json.code,
        discountType: json.discountType,
        discountValue: json.discountValue,
        discountInr: json.discountInr,
      });
      setCouponInput(json.code);
    } catch (err) {
      setAppliedCoupon(null);
      setCouponError(err instanceof Error ? err.message : 'Could not apply coupon.');
    } finally {
      setCouponLoading(false);
    }
  };

  const validateShipping = (): { ok: boolean; error?: string; customer?: ShippingDetails } => {
    const clean: ShippingDetails = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      addressLine1: addressLine1.trim(),
      addressLine2: addressLine2.trim(),
      city: city.trim(),
      state: stateName.trim(),
      pincode: pincode.trim(),
      country: country.trim(),
      notes: notes.trim(),
    };

    if (!clean.fullName) return { ok: false, error: 'Please enter your full name for shipment.' };
    if (!clean.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
      return { ok: false, error: 'Please enter a valid email address for order confirmation.' };
    }
    if (!clean.phone || clean.phone.replace(/\D/g, '').length < 7) {
      return { ok: false, error: 'Please enter a valid phone / WhatsApp number.' };
    }
    if (!clean.addressLine1) return { ok: false, error: 'Please enter your street / house address.' };
    if (!clean.city) return { ok: false, error: 'Please enter your city.' };
    if (!clean.state) return { ok: false, error: 'Please enter your state / province.' };
    if (!clean.pincode) return { ok: false, error: 'Please enter your PIN / postal code.' };
    if (!clean.country) return { ok: false, error: 'Please enter your country.' };

    return { ok: true, customer: clean };
  };

  const handleRazorpayCheckout = async () => {
    setPaymentError(null);
    setPaymentNotice(null);

    if (!agreedToTerms) return;

    const shipCheck = validateShipping();
    if (!shipCheck.ok || !shipCheck.customer) {
      setPaymentError(shipCheck.error || 'Please complete all required shipping details.');
      return;
    }

    if (!RAZORPAY_KEY_ID) {
      setPaymentError('Razorpay public key (VITE_RAZORPAY_KEY_ID) is not configured.');
      return;
    }

    if (amountPaise < 100) {
      setPaymentError('Order total must be at least ₹1.00 (100 paise) to proceed.');
      return;
    }

    if (!window.Razorpay) {
      setPaymentError(
        'Razorpay Checkout script failed to load. Please check your internet connection and refresh the page.',
      );
      return;
    }

    const customerSnapshot = shipCheck.customer;
    setIsPaying(true);

    try {
      // STEP 1: Create order on backend (also saves pending checkout & shipping details)
      const orderRes = await fetch(`${API_BASE}/api/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: Math.round(baseAmountInr * 100),
          currency: chargeCurrency,
          receipt: `cb_${Date.now()}`,
          couponCode: appliedCoupon?.code || undefined,
          customer: customerSnapshot,
          items: items.map((it) => ({
            id: it.id,
            name: it.name,
            variant: it.variant,
            quantity: it.quantity,
            price: it.price,
          })),
          displayCurrency: currency,
          displaySubtotal: subtotal,
        }),
      });

      const orderData = await orderRes.json().catch(() => ({}));
      if (!orderRes.ok || !orderData.order_id) {
        throw new Error(orderData.error || 'Could not create payment order. Please try again.');
      }

      const itemSummary =
        items.length === 1
          ? `${items[0].name} × ${items[0].quantity}`
          : `${items.length} items from Cryptiva Bits`;

      // STEP 2: Open Razorpay Checkout modal
      const rzp = new window.Razorpay({
        key: RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.order_id,
        name: 'Cryptiva Bits',
        description: itemSummary,
        image: `${window.location.origin}/media/brand/logo-192.png`,
        prefill: {
          name: customerSnapshot.fullName,
          email: customerSnapshot.email,
          contact: customerSnapshot.phone,
        },
        theme: { color: '#281A39' },
        handler: async (response) => {
          try {
            // STEP 3: Verify payment signature on backend
            const verifyRes = await fetch(`${API_BASE}/api/verify-payment`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json().catch(() => ({}));
            if (!verifyRes.ok || !verifyData.success) {
              throw new Error(
                verifyData.error || 'Payment verification failed. Please contact support.',
              );
            }

            setConfirmedPayment({
              orderId: verifyData.order_id || response.razorpay_order_id,
              paymentId: verifyData.payment_id || response.razorpay_payment_id,
              amountPaise: orderData.amount,
              currency: orderData.currency,
              customer: customerSnapshot,
            });
            clearCart();
            setAgreedToTerms(false);
          } catch (err) {
            setPaymentError(
              err instanceof Error
                ? err.message
                : 'Unable to verify payment signature. Please contact support with your payment ID.',
            );
          } finally {
            setIsPaying(false);
          }
        },
        modal: {
          ondismiss: () => {
            setIsPaying(false);
            setPaymentNotice('Payment was cancelled. Your cart and shipping details are still saved.');
          },
        },
      });

      rzp.on('payment.failed', (failed) => {
        setIsPaying(false);
        const msg =
          failed?.error?.description ||
          failed?.error?.reason ||
          'Payment failed. Please try another payment method.';
        setPaymentError(msg);
        fetch(`${API_BASE}/api/payment-failed`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            razorpay_order_id: orderData.order_id,
            reason: msg,
          }),
        }).catch(() => {});
      });

      rzp.open();
    } catch (err) {
      setIsPaying(false);
      setPaymentError(
        err instanceof Error
          ? err.message
          : 'Failed to start checkout. Please ensure the payment server is running.',
      );
    }
  };

  return (
    <div className="cb-subpage">
      <div className="cb-subpage-inner" style={{ maxWidth: 1080 }}>
        <h1 style={{ fontSize: 34, fontWeight: 700, margin: '0 0 28px', color: '#141413' }}>
          {t('My Cart', '我的購物車')}
        </h1>

        {confirmedPayment ? (
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: '44px 28px',
              textAlign: 'center',
              boxShadow: '0 6px 24px rgba(20,20,19,0.06)',
              maxWidth: 600,
              margin: '0 auto',
            }}
          >
            <CheckCircle2 size={54} color="#19703B" style={{ margin: '0 auto 14px' }} />
            <h2 style={{ margin: '0 0 10px', fontSize: 26 }}>Payment Verified &amp; Order Confirmed</h2>
            <p style={{ color: '#575550', margin: '0 0 22px' }}>
              Thank you for ordering with Cryptiva Bits! Your payment has been verified by Razorpay and your shipment details are recorded.
            </p>
            <div
              style={{
                background: '#F4F3EF',
                border: '1px solid #D8D5CD',
                borderRadius: 8,
                padding: '16px 20px',
                margin: '0 auto 24px',
                textAlign: 'left',
                fontSize: 13.5,
                lineHeight: 1.75,
                color: '#281A39',
                wordBreak: 'break-word',
              }}
            >
              <div><strong>Order ID:</strong> {confirmedPayment.orderId}</div>
              <div><strong>Payment ID:</strong> {confirmedPayment.paymentId}</div>
              <div>
                <strong>Amount Paid:</strong> ₹{(confirmedPayment.amountPaise / 100).toLocaleString('en-IN')}{' '}
                {confirmedPayment.currency}
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid #D8D5CD', margin: '10px 0' }} />
              <div><strong>Ship To:</strong> {confirmedPayment.customer.fullName}</div>
              <div>{confirmedPayment.customer.phone} · {confirmedPayment.customer.email}</div>
              <div>
                {confirmedPayment.customer.addressLine1}
                {confirmedPayment.customer.addressLine2 ? `, ${confirmedPayment.customer.addressLine2}` : ''}
                , {confirmedPayment.customer.city}, {confirmedPayment.customer.state} – {confirmedPayment.customer.pincode}
                , {confirmedPayment.customer.country}
              </div>
            </div>
            <Link to="/" className="cb-btn-primary">
              {t('Back to Home', '返回首頁')}
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 10,
              padding: '72px 24px',
              textAlign: 'center',
              boxShadow: '0 4px 18px rgba(20, 20, 19, 0.06)',
            }}
          >
            <ShoppingBag size={46} color="#72706B" style={{ margin: '0 auto 14px' }} />
            <h2 style={{ fontSize: 24, margin: '0 0 10px', color: '#141413' }}>
              {t('Cart is empty', '購物車是空的')}
            </h2>
            <p style={{ color: '#575550', margin: '0 0 24px' }}>
              {t(
                'Explore Cryptiva Bits+ and Cryptiva Bits (Legacy) to add a calculator to your cart.',
                '探索 Cryptiva Bits+ 與 Cryptiva Bits (初代經典版) 並加入購物車。',
                'Tingnan ang Cryptiva Bits+ at Cryptiva Bits (Legacy) upang idagdag sa iyong cart.',
              )}
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/" className="cb-btn-secondary">
                {t('Continue Browsing', '繼續瀏覽', 'Magpatuloy sa Pagtingin')}
              </Link>
              <Link to="/product-page/ai-calculator-with-camera" className="cb-btn-primary">
                {t('View Calculator', '查看計算機', 'Tingnan ang Calculator')}
              </Link>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
              gap: 24,
              alignItems: 'start',
            }}
          >
            {/* Left Column: Cart Items + Shipping Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: 10,
                  padding: '20px 24px',
                  boxShadow: '0 4px 18px rgba(20, 20, 19, 0.06)',
                }}
              >
                <h2 style={{ margin: '0 0 8px', fontSize: 19, fontWeight: 700, color: '#281A39' }}>
                  Order Items ({items.reduce((s, i) => s + i.quantity, 0)})
                </h2>
                {items.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.variant}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 14,
                      padding: '16px 0',
                      borderBottom: idx < items.length - 1 ? '1px solid #ECEAE4' : 'none',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: 64,
                        height: 64,
                        objectFit: 'cover',
                        borderRadius: 6,
                        border: '1px solid #ECEAE4',
                      }}
                    />
                    <div style={{ flex: '1 1 160px', minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 16, color: '#141413' }}>{item.name}</div>
                      <div style={{ fontSize: 13.5, color: '#575550', margin: '2px 0 8px' }}>
                        {item.variant}
                      </div>
                      <div style={{ fontWeight: 700 }}>{formatPrice(item.price)} {currency}</div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateQty(item.id, item.variant, item.quantity - 1)}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 6,
                          border: '1px solid #D8D5CD',
                          background: '#FFFFFF',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ minWidth: 22, textAlign: 'center', fontWeight: 600 }}>
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateQty(item.id, item.variant, item.quantity + 1)}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 6,
                          border: '1px solid #D8D5CD',
                          background: '#FFFFFF',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() => removeItem(item.id, item.variant)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#72706B',
                        cursor: 'pointer',
                        padding: 4,
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Required Shipping Details Card */}
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: 10,
                  padding: '22px 24px',
                  boxShadow: '0 4px 18px rgba(20, 20, 19, 0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <MapPin size={19} color="#281A39" />
                  <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: '#281A39' }}>
                    {t('Shipping & Contact Details', '寄送與聯絡資訊')}
                  </h2>
                </div>
                <p style={{ margin: '0 0 18px', fontSize: 13.5, color: '#575550' }}>
                  Required before payment so we can deliver your order and send confirmation details.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <label style={labelStyle} htmlFor="ship-name">Full Name *</label>
                    <input
                      id="ship-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Recipient full name"
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
                    <div>
                      <label style={labelStyle} htmlFor="ship-email">Email Address *</label>
                      <input
                        id="ship-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor="ship-phone">Phone / WhatsApp *</label>
                      <input
                        id="ship-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle} htmlFor="ship-addr1">Address Line 1 (House / Flat, Street) *</label>
                    <input
                      id="ship-addr1"
                      type="text"
                      required
                      value={addressLine1}
                      onChange={(e) => setAddressLine1(e.target.value)}
                      placeholder="House / Flat no., Building, Street, Locality"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={labelStyle} htmlFor="ship-addr2">Address Line 2 / Landmark (optional)</label>
                    <input
                      id="ship-addr2"
                      type="text"
                      value={addressLine2}
                      onChange={(e) => setAddressLine2(e.target.value)}
                      placeholder="Apartment, Area, or nearby landmark"
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
                    <div>
                      <label style={labelStyle} htmlFor="ship-city">City *</label>
                      <input
                        id="ship-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor="ship-state">State / Province *</label>
                      <input
                        id="ship-state"
                        type="text"
                        required
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        placeholder="State"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
                    <div>
                      <label style={labelStyle} htmlFor="ship-pin">PIN / Postal Code *</label>
                      <input
                        id="ship-pin"
                        type="text"
                        required
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="e.g. 110001"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle} htmlFor="ship-country">Country *</label>
                      <input
                        id="ship-country"
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="India"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle} htmlFor="ship-notes">Delivery Notes (optional)</label>
                    <textarea
                      id="ship-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Gate code, preferred delivery window, or special instructions"
                      style={{
                        ...inputStyle,
                        height: 'auto',
                        padding: '10px 12px',
                        resize: 'vertical',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary + Razorpay Checkout */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 10,
                padding: '26px',
                boxShadow: '0 4px 18px rgba(20, 20, 19, 0.06)',
              }}
            >
              <h2 style={{ margin: '0 0 18px', fontSize: 21, fontWeight: 700 }}>
                {t('Order Summary', '訂單摘要')}
              </h2>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                  fontSize: 15,
                  color: '#575550',
                }}
              >
                <span>{t('Subtotal', '小計', 'Subtotal')}</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 14,
                  fontSize: 15,
                  color: '#575550',
                }}
              >
                <span>{t('Delivery', '運費', 'Pagpapadala')}</span>
                <span>{t('FREE (Digital / Calculated)', '免費（數位 / 依結帳計算）', 'LIBRE (Digital / Kinalkula)')}</span>
              </div>

              {/* Coupon Code Box */}
              <div
                style={{
                  background: '#F8F7FA',
                  border: '1px solid #EAE6EE',
                  borderRadius: 8,
                  padding: '12px',
                  marginBottom: 16,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#281A39', marginBottom: 8 }}>
                  <Tag size={14} />
                  <span>Have a coupon code?</span>
                </div>
                {appliedCoupon ? (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: '#EBF7EE',
                      border: '1px solid #B7E1C4',
                      color: '#19703B',
                      borderRadius: 6,
                      padding: '8px 10px',
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    <span>
                      {appliedCoupon.code} applied (
                      {appliedCoupon.discountType === 'percent'
                        ? `${appliedCoupon.discountValue}% off`
                        : `₹${appliedCoupon.discountValue} off`}
                      )
                    </span>
                    <button
                      type="button"
                      aria-label="Remove coupon"
                      onClick={() => {
                        setAppliedCoupon(null);
                        setCouponInput('');
                        setCouponError(null);
                      }}
                      style={{ background: 'transparent', border: 'none', color: '#19703B', cursor: 'pointer', padding: 2 }}
                    >
                      <X size={15} />
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Enter code (e.g. SAVE10)"
                      aria-label="Coupon code"
                      style={{
                        flex: 1,
                        height: 36,
                        padding: '0 10px',
                        borderRadius: 6,
                        border: '1px solid #D8D5CD',
                        fontSize: 13.5,
                        textTransform: 'uppercase',
                        background: '#FFFFFF',
                      }}
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      disabled={couponLoading}
                      className="cb-btn-secondary"
                      style={{ height: 36, padding: '0 14px', fontSize: 13 }}
                    >
                      {couponLoading ? 'Checking…' : 'Apply'}
                    </button>
                  </div>
                )}
                {couponError && (
                  <div style={{ color: '#991B1B', fontSize: 12.5, marginTop: 6 }}>{couponError}</div>
                )}
              </div>

              {discountInr > 0 && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                    fontSize: 14.5,
                    color: '#19703B',
                    fontWeight: 600,
                  }}
                >
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span>−₹{discountInr.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div
                style={{
                  borderTop: '1px solid #ECEAE4',
                  paddingTop: 14,
                  marginBottom: currency !== 'INR' || discountInr > 0 ? 6 : 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                <span>{t('Total', '總計', 'Kabuuan')}</span>
                <span>
                  {currency === 'INR'
                    ? `₹${amountInInr.toLocaleString('en-IN')} INR`
                    : `${formatPrice(subtotal)} ${currency}`}
                </span>
              </div>
              {(currency !== 'INR' || discountInr > 0) && (
                <div style={{ fontSize: 12.5, color: '#575550', marginBottom: 18 }}>
                  Payable via Razorpay in INR: <strong>₹{amountInInr.toLocaleString('en-IN')}</strong>
                </div>
              )}

              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  marginBottom: 16,
                  padding: '12px 14px',
                  borderRadius: 6,
                  background: '#F4F3EF',
                  border: '1px solid #D8D5CD',
                  fontSize: 13.5,
                  lineHeight: 1.55,
                  color: '#3A3935',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  style={{ marginTop: 3, accentColor: '#141413', flexShrink: 0 }}
                />
                <span>
                  I have read and agree to the{' '}
                  <Link to="/terms-and-conditions" style={{ color: '#141413', fontWeight: 600, textDecoration: 'underline' }}>
                    Cryptiva Terms and Conditions
                  </Link>{' '}
                  and the linked{' '}
                  <Link to="/shipping-policy" style={{ color: '#141413', fontWeight: 600, textDecoration: 'underline' }}>
                    Shipping
                  </Link>
                  ,{' '}
                  <Link to="/terms-and-conditions#section-12" style={{ color: '#141413', fontWeight: 600, textDecoration: 'underline' }}>
                    Cancellation
                  </Link>
                  ,{' '}
                  <Link to="/return-refund-warranty-policy" style={{ color: '#141413', fontWeight: 600, textDecoration: 'underline' }}>
                    Returns and Refunds
                  </Link>
                  , and{' '}
                  <Link to="/privacy-policy" style={{ color: '#141413', fontWeight: 600, textDecoration: 'underline' }}>
                    Privacy
                  </Link>{' '}
                  policies in the versions presented to me at checkout, and understand that Cryptiva may use third-party suppliers and fulfilment partners without removing statutory obligations.
                </span>
              </label>

              {paymentError && (
                <div
                  role="alert"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8,
                    marginBottom: 14,
                    padding: '10px 12px',
                    borderRadius: 6,
                    background: '#FDECEC',
                    border: '1px solid #F5C2C2',
                    color: '#991B1B',
                    fontSize: 13.5,
                    lineHeight: 1.45,
                  }}
                >
                  <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{paymentError}</span>
                </div>
              )}

              {paymentNotice && (
                <div
                  role="status"
                  style={{
                    marginBottom: 14,
                    padding: '10px 12px',
                    borderRadius: 6,
                    background: '#F4F3EF',
                    border: '1px solid #D8D5CD',
                    color: '#3A3935',
                    fontSize: 13.5,
                    lineHeight: 1.45,
                  }}
                >
                  {paymentNotice}
                </div>
              )}

              <button
                type="button"
                className="cb-btn-primary"
                disabled={!agreedToTerms || isPaying}
                style={{ width: '100%', gap: 8 }}
                onClick={handleRazorpayCheckout}
              >
                {isPaying ? (
                  <>
                    <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
                    <span>Processing…</span>
                  </>
                ) : (
                  <>
                    <Lock size={15} />
                    <span>{t('Pay with Razorpay', '使用 Razorpay 付款', 'Magbayad gamit ang Razorpay')}</span>
                  </>
                )}
              </button>
              <div style={{ textAlign: 'center', fontSize: 12, color: '#72706B', marginTop: 10 }}>
                Secured by Razorpay · UPI, RuPay, Cards &amp; Netbanking
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
