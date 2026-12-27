import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';

export const CartPage: React.FC = () => {
  const { items, subtotal, updateQty, removeItem, clearCart } = useCart();
  const { currency, formatPrice } = useCurrency();
  const { t } = useLanguage();
  const [checkedOut, setCheckedOut] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  return (
    <div className="cb-subpage">
      <div className="cb-subpage-inner" style={{ maxWidth: 960 }}>
        <h1 style={{ fontSize: 34, fontWeight: 700, margin: '0 0 28px', color: '#141413' }}>
          {t('My Cart', '我的購物車')}
        </h1>

        {checkedOut ? (
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 4,
              padding: '52px 32px',
              textAlign: 'center',
              boxShadow: '0 6px 24px rgba(20,20,19,0.06)',
            }}
          >
            <CheckCircle2 size={54} color="#141413" style={{ margin: '0 auto 14px' }} />
            <h2 style={{ margin: '0 0 10px', fontSize: 26 }}>Order Received</h2>
            <p style={{ color: '#575550', margin: '0 0 24px', maxWidth: 460, marginInline: 'auto' }}>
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
              borderRadius: 4,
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
              gap: 24,
              alignItems: 'start',
            }}
          >
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 4,
                padding: '20px 24px',
                boxShadow: '0 4px 18px rgba(20, 20, 19, 0.06)',
              }}
            >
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
                      borderRadius: 4,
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

            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 4,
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
                  marginBottom: 16,
                  fontSize: 15,
                  color: '#575550',
                }}
              >
                <span>{t('Delivery', '運費', 'Pagpapadala')}</span>
                <span>{t('FREE (Digital / Calculated)', '免費（數位 / 依結帳計算）', 'LIBRE (Digital / Kinalkula)')}</span>
              </div>
              <div
                style={{
                  borderTop: '1px solid #ECEAE4',
                  paddingTop: 14,
                  marginBottom: 22,
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                <span>{t('Total', '總計', 'Kabuuan')}</span>
                <span>{formatPrice(subtotal)} {currency}</span>
              </div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  marginBottom: 18,
                  padding: '12px 14px',
                  borderRadius: 4,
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
