import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronRight, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

export const CartToast: React.FC = () => {
  const { lastAdded, dismissToast, totalCount } = useCart();
  const { t } = useLanguage();
  const navigate = useNavigate();

  if (!lastAdded) return null;

  const handleOpenCart = () => {
    dismissToast();
    navigate('/cart-page');
  };

  return (
    <div className="cb-cart-toast-wrap" role="status" aria-live="polite">
      <div
        className="cb-cart-toast"
        role="button"
        tabIndex={0}
        onClick={handleOpenCart}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpenCart();
          }
        }}
      >
        <img
          src={lastAdded.image}
          alt={lastAdded.name}
          className="cb-cart-toast-img"
        />

        <div className="cb-cart-toast-body">
          <div className="cb-cart-toast-title">
            <CheckCircle2 size={15} color="#7CE0A0" />
            <span>
              {t('Added to Cart', '已加入購物車', 'Naidagdag sa Cart')}
            </span>
          </div>
          <div className="cb-cart-toast-sub">
            {lastAdded.name} ({lastAdded.quantity})
          </div>
        </div>

        <div className="cb-cart-toast-cta">
          <span>{t(`View Cart (${totalCount})`, `查看 (${totalCount})`, `Cart (${totalCount})`)}</span>
          <ChevronRight size={15} />
        </div>

        <button
          type="button"
          className="cb-cart-toast-close"
          aria-label="Close notification"
          onClick={(e) => {
            e.stopPropagation();
            dismissToast();
          }}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};
