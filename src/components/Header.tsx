import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage, type LanguageCode } from '../context/LanguageContext';
import { CURRENCIES, useCurrency, type CurrencyCode } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import { useModals } from '../context/ModalContext';

const LANG_OPTIONS: Array<{ code: LanguageCode; short: string; label: string }> = [
  { code: 'en', short: 'EN', label: 'EN · English' },
  { code: 'fil', short: 'FIL', label: 'FIL · Filipino' },
  { code: 'zh', short: 'ZH', label: 'ZH · 中文' },
];

const CURRENCY_OPTIONS: CurrencyCode[] = ['USD', 'EUR', 'INR', 'PHP'];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);

  const { lang, setLang, t } = useLanguage();
  const { currency, setCurrency, config } = useCurrency();
  const { totalCount } = useCart();
  const { setLoginOpen, userEmail, logout } = useModals();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
      if (currencyRef.current && !currencyRef.current.contains(e.target as Node)) {
        setCurrencyMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navItems = [
    { to: '/', label: t('Home', '首頁', 'Tahanan'), end: true },
    { to: '/product-page/ai-calculator-with-camera', label: t('Product', '產品', 'Produkto'), end: false },
    { to: '/pricing-plans/list', label: t('AI Plan', 'AI 方案', 'Planong AI'), end: false },
    { to: '/faq', label: t('FAQ', '常見問題', 'Mga Tanong'), end: false },
    { to: '/importantnotice', label: t('Important Notice', '重要須知', 'Paalala'), end: false },
    { to: '/contact', label: t('Contact', '聯絡我們', 'Makipag-ugnayan'), end: false },
  ];

  const currentLangShort = LANG_OPTIONS.find((l) => l.code === lang)?.short ?? 'EN';

  return (
    <>
      <header className={`cb-header${scrolled ? ' scrolled' : ''}`}>
        <div className="cb-header-inner">
          <div className="cb-header-left">
            <Link to="/" className="cb-brand-logo" aria-label="Cryptiva Bits logo">
              <img src="/media/brand/logo-nav.png" alt="Cryptiva Bits logo" />
            </Link>

            <nav className="cb-nav" aria-label="Main navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="cb-header-actions">
            {/* Currency Selector */}
            <div className="cb-lang-wrap" ref={currencyRef}>
              <button
                type="button"
                className="cb-lang-btn cb-currency-btn"
                aria-expanded={currencyMenuOpen}
                aria-haspopup="menu"
                aria-label="Select currency"
                onClick={() => {
                  setCurrencyMenuOpen((v) => !v);
                  setLangMenuOpen(false);
                }}
              >
                <span>{config.symbol} {config.code}</span>
                <ChevronDown size={14} />
              </button>
              {currencyMenuOpen && (
                <div className="cb-lang-menu" role="menu" style={{ minWidth: 132 }}>
                  {CURRENCY_OPTIONS.map((code) => (
                    <button
                      key={code}
                      type="button"
                      role="menuitem"
                      className={`cb-lang-option${currency === code ? ' selected' : ''}`}
                      onClick={() => {
                        setCurrency(code);
                        setCurrencyMenuOpen(false);
                      }}
                    >
                      {CURRENCIES[code].label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* EN / FIL / ZH Selector */}
            <div className="cb-lang-wrap" ref={langRef}>
              <button
                type="button"
                className="cb-lang-btn"
                aria-expanded={langMenuOpen}
                aria-haspopup="menu"
                aria-label="Select language"
                onClick={() => {
                  setLangMenuOpen((v) => !v);
                  setCurrencyMenuOpen(false);
                }}
              >
                <span>{currentLangShort}</span>
                <ChevronDown size={14} />
              </button>
              {langMenuOpen && (
                <div className="cb-lang-menu" role="menu" style={{ minWidth: 136 }}>
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      role="menuitem"
                      className={`cb-lang-option${lang === opt.code ? ' selected' : ''}`}
                      onClick={() => {
                        setLang(opt.code);
                        setLangMenuOpen(false);
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Log In Pill */}
            {userEmail ? (
              <button
                type="button"
                className="cb-login-btn"
                onClick={logout}
                title={t('Sign out', '登出', 'Mag-log out')}
              >
                <img src="/media/img/11062b_a665589c756245698b74a1c05efd6e2e~mv2.webp" alt="User avatar" />
                <span>{userEmail.split('@')[0]}</span>
              </button>
            ) : (
              <button
                type="button"
                className="cb-login-btn"
                onClick={() => setLoginOpen(true)}
              >
                <img src="/media/img/11062b_a665589c756245698b74a1c05efd6e2e~mv2.webp" alt="Heart badge" />
                <span>{t('Log In', '登入', 'Mag-log In')}</span>
              </button>
            )}

            {/* Shopping Cart Icon + Count */}
            <button
              type="button"
              className="cb-cart-btn"
              aria-label={`Cart with ${totalCount} items`}
              onClick={() => navigate('/cart-page')}
            >
              <svg width="26" height="28" viewBox="0 0 26 28" fill="none" aria-hidden="true">
                <path
                  d="M8.5 8V6.5C8.5 4.015 10.515 2 13 2C15.485 2 17.5 4.015 17.5 6.5V8"
                  stroke="#141413"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <rect x="2.5" y="8" width="21" height="17.5" rx="2.5" fill="#141413" />
              </svg>
              <span className="cb-cart-badge">{totalCount}</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="cb-mobile-toggle"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="cb-mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <Link to="/" className="cb-brand-logo" onClick={() => setMobileOpen(false)}>
              <img src="/media/brand/logo-nav.png" alt="Cryptiva Bits" />
              <span style={{ fontWeight: 700, fontSize: 18 }}>Cryptiva Bits</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              style={{
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                color: '#141413',
                width: 44,
                height: 44,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 19, fontWeight: 600 }}>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                style={{ padding: '12px 4px', borderBottom: '1px solid #D8D5CD' }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Touch-friendly Mobile Language & Currency Pickers */}
          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: '#575550', marginBottom: 8 }}>
                {t('LANGUAGE', '語言', 'WIKA')}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    style={{
                      padding: '9px 14px',
                      borderRadius: 999,
                      border: lang === opt.code ? '1.5px solid #141413' : '1px solid #C6C2B8',
                      background: lang === opt.code ? '#141413' : '#FFFFFF',
                      color: lang === opt.code ? '#FFFFFF' : '#141413',
                      fontSize: 13.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: '#575550', marginBottom: 8 }}>
                {t('CURRENCY', '貨幣', 'SALAPI')}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {CURRENCY_OPTIONS.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    style={{
                      padding: '9px 14px',
                      borderRadius: 999,
                      border: currency === code ? '1.5px solid #141413' : '1px solid #C6C2B8',
                      background: currency === code ? '#141413' : '#FFFFFF',
                      color: currency === code ? '#FFFFFF' : '#141413',
                      fontSize: 13.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {CURRENCIES[code].label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="cb-btn-primary"
              style={{ marginTop: 8, width: '100%' }}
              onClick={() => {
                setMobileOpen(false);
                if (userEmail) logout();
                else setLoginOpen(true);
              }}
            >
              {userEmail ? t('Sign Out', '登出', 'Mag-log Out') : t('Log In', '登入', 'Mag-log In')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
