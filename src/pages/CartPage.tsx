import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

export const CartPage: React.FC = () => {
  const { items, subtotal, updateQty, removeItem, clearCart } = useCart();
  const { t } = useLanguage();
  const [checkedOut, setCheckedOut] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  return (
    <div className="cb-subpage">
      <div className="cb-subpage-inner" style={{ maxWidth: 960 }}>
        <h1 style={{ fontSize: 34, fontWeight: 700, margin: '0 0 28px', color: '#281A39' }}>
          {t('My Cart', '我的購物車')}
        </h1>

        {checkedOut ? (
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 16,
              padding: '52px 32px',
              textAlign: 'center',
              boxShadow: '0 6px 24px rgba(40,26,57,0.06)',
            }}
          >
            <CheckCircle2 size={54} color="#281A39" style={{ margin: '0 auto 14px' }} />
            <h2 style={{ margin: '0 0 10px', fontSize: 26 }}>Order Received</h2>
            <p style={{ color: '#5C5168', margin: '0 0 24px', maxWidth: 460, marginInline: 'auto' }}>
              Thank you for ordering with Cryptiva Bits! A confirmation and activation instructions for your plan have been prepared for your account.
            </p>
            <Link to="/" className="cb-btn-primary">
              {t('Back to Home', '返回首頁')}
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 16,
              padding: '72px 24px',
              textAlign: 'center',
              boxShadow: '0 4px 18px rgba(40, 26, 57, 0.06)',
            }}
          >
            <ShoppingBag size={46} color="#8F8898" style={{ margin: '0 auto 14px' }} />
            <h2 style={{ fontSize: 24, margin: '0 0 10px', color: '#281A39' }}>
              {t('Cart is empty', '購物車是空的')}
            </h2>
            <p style={{ color: '#5C5168', margin: '0 0 24px' }}>
              {t(
                'Browse Cryptiva Bits+ or AI Plans to add items to your cart.',
                '探索 Cryptiva Bits+ 或 AI 點數方案並加入購物車。',
              )}
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/" className="cb-btn-secondary">
                {t('Continue Browsing', '繼續瀏覽')}
              </Link>
              <Link to="/pricing-plans/list" className="cb-btn-primary">
                {t('View AI Plans', '瀏覽 AI 方案')}
              </Link>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 28,
              alignItems: 'start',
            }}
          >
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 16,
                padding: '20px 24px',
                boxShadow: '0 4px 18px rgba(40, 26, 57, 0.06)',
              }}
            >
              {items.map((item, idx) => (
                <div
                  key={`${item.id}-${item.variant}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '16px 0',
                    borderBottom: idx < items.length - 1 ? '1px solid #ECE8F0' : 'none',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: 68,
                      height: 68,
                      objectFit: 'cover',
                      borderRadius: 10,
                      border: '1px solid #ECE8F0',
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 16, color: '#281A39' }}>{item.name}</div>
                    <div style={{ fontSize: 13.5, color: '#5C5168', margin: '2px 0 8px' }}>
                      {item.variant}
                    </div>
                    <div style={{ fontWeight: 700 }}>${item.price.toFixed(2)} USD</div>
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
                        border: '1px solid #D5D2DA',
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
                        border: '1px solid #D5D2DA',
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
                      color: '#8F8898',
                      cursor: 'pointer',
                      padding: 4,
                    }}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 16,
                padding: '26px',
                boxShadow: '0 4px 18px rgba(40, 26, 57, 0.06)',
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
                  color: '#5C5168',
                }}
              >
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 16,
                  fontSize: 15,
                  color: '#5C5168',
                }}
              >
                <span>Delivery</span>
                <span>FREE (Digital / Calculated)</span>
              </div>
              <div
                style={{
                  borderTop: '1px solid #ECE8F0',
                  paddingTop: 14,
                  marginBottom: 22,
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                <span>Total</span>
                <span>${subtotal.toFixed(2)} USD</span>
              </div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  marginBottom: 18,
                  padding: '12px 14px',
                  borderRadius: 10,
                  background: '#F8F6FB',
                  border: '1px solid #E2DFE6',
                  fontSize: 13.5,
                  lineHeight: 1.55,
                  color: '#463A55',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  style={{ marginTop: 3, accentColor: '#281A39', flexShrink: 0 }}
                />
                <span>
                  I have read and agree to the{' '}
                  <Link to="/terms-and-conditions" style={{ color: '#281A39', fontWeight: 600, textDecoration: 'underline' }}>
                    Cryptiva Terms and Conditions
                  </Link>{' '}
                  and the linked{' '}
                  <Link to="/shipping-policy" style={{ color: '#281A39', fontWeight: 600, textDecoration: 'underline' }}>
                    Shipping
                  </Link>
                  ,{' '}
                  <Link to="/terms-and-conditions#section-12" style={{ color: '#281A39', fontWeight: 600, textDecoration: 'underline' }}>
                    Cancellation
                  </Link>
                  ,{' '}
                  <Link to="/return-refund-warranty-policy" style={{ color: '#281A39', fontWeight: 600, textDecoration: 'underline' }}>
                    Returns and Refunds
                  </Link>
                  , and{' '}
                  <Link to="/privacy-policy" style={{ color: '#281A39', fontWeight: 600, textDecoration: 'underline' }}>
                    Privacy
                  </Link>{' '}
                  policies in the versions presented to me at checkout, and understand that Cryptiva may use third-party suppliers and fulfilment partners without removing statutory obligations.
                </span>
              </label>

              <button
                type="button"
                className="cb-btn-primary"
                disabled={!agreedToTerms}
                style={{ width: '100%' }}
                onClick={() => {
                  clearCart();
                  setAgreedToTerms(false);
                  setCheckedOut(true);
                }}
              >
                {t('Checkout', '前往結帳')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
