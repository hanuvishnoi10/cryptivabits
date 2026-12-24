import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useModals } from '../context/ModalContext';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const { lang, setLang, t } = useLanguage();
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
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navItems = [
    { to: '/', label: t('Home', '首頁'), end: true },
    { to: '/product-page/ai-calculator-with-camera', label: t('Product', '產品'), end: false },
    { to: '/pricing-plans/list', label: t('AI Plan', 'AI 方案'), end: false },
    { to: '/faq', label: t('FAQ', '常見問題'), end: false },
    { to: '/importantnotice', label: t('Important Notice', '重要須知'), end: false },
    { to: '/contact', label: t('Contact', '聯絡我們'), end: false },
  ];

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
            {/* EN / ZH Selector */}
            <div className="cb-lang-wrap" ref={langRef}>
              <button
                type="button"
                className="cb-lang-btn"
                aria-expanded={langMenuOpen}
                aria-haspopup="menu"
                onClick={() => setLangMenuOpen((v) => !v)}
              >
                <span>{lang === 'en' ? 'EN' : 'ZH'}</span>
                <ChevronDown size={15} />
              </button>
              {langMenuOpen && (
                <div className="cb-lang-menu" role="menu">
                  <button
                    type="button"
                    role="menuitem"
                    className={`cb-lang-option${lang === 'en' ? ' selected' : ''}`}
                    onClick={() => {
                      setLang('en');
                      setLangMenuOpen(false);
                    }}
                  >
                    EN · English
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className={`cb-lang-option${lang === 'zh' ? ' selected' : ''}`}
                    onClick={() => {
                      setLang('zh');
                      setLangMenuOpen(false);
                    }}
                  >
                    ZH · 中文
                  </button>
                </div>
              )}
            </div>

            {/* Log In Pill */}
            {userEmail ? (
              <button
                type="button"
                className="cb-login-btn"
                onClick={logout}
                title={t('Sign out', '登出')}
              >
                <img src="/media/img/11062b_a665589c756245698b74a1c05efd6e2e~mv2.png" alt="User avatar" />
                <span>{userEmail.split('@')[0]}</span>
              </button>
            ) : (
              <button
                type="button"
                className="cb-login-btn"
                onClick={() => setLoginOpen(true)}
              >
                <img src="/media/img/11062b_a665589c756245698b74a1c05efd6e2e~mv2.png" alt="Heart badge" />
                <span>{t('Log In', '登入')}</span>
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
                  stroke="#281A39"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <rect x="2.5" y="8" width="21" height="17.5" rx="2.5" fill="#281A39" />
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
            <Link to="/" className="cb-brand-logo" onClick={() => setMobileOpen(false)}>
              <img src="/media/brand/logo-nav.png" alt="Cryptiva Bits" />
              <span style={{ fontWeight: 700, fontSize: 18 }}>Cryptiva Bits</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#281A39' }}
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 18, fontSize: 20, fontWeight: 600 }}>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                style={{ padding: '8px 0', borderBottom: '1px solid #E2DFE6' }}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              className="cb-btn-primary"
              style={{ marginTop: 14, width: '100%' }}
              onClick={() => {
                setMobileOpen(false);
                if (userEmail) logout();
                else setLoginOpen(true);
              }}
            >
              {userEmail ? t('Sign Out', '登出') : t('Log In', '登入')}
            </button>
          </nav>
        </div>
      )}
    </>
  );
};
