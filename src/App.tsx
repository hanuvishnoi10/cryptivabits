import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { CartProvider } from './context/CartContext';
import { ModalProvider } from './context/ModalContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GlobalModals } from './components/Modals';
import { ChatBotWidget } from './components/ChatBotWidget';
import { CartToast } from './components/CartToast';
import { HomePage } from './pages/HomePage';
import { ProductPlusPage } from './pages/ProductPlusPage';
import { PricingPlansPage } from './pages/PricingPlansPage';
import { FaqPage } from './pages/FaqPage';
import { ImportantNoticePage } from './pages/ImportantNoticePage';
import { PatchNotePage } from './pages/PatchNotePage';
import { FullPatchNotesPage } from './pages/FullPatchNotesPage';
import { UserManualPage } from './pages/UserManualPage';
import { Guide4GPage } from './pages/Guide4GPage';
import { CartPage } from './pages/CartPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import {
  AiPlanPolicyPage,
  PrivacyPage,
  ReturnPolicyPage,
  ShippingPage,
  TermsPage,
} from './pages/PolicyPages';
import { NotFoundPage } from './pages/NotFoundPage';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

const ZhRedirectPage: React.FC = () => {
  const { setLang } = useLanguage();
  useEffect(() => {
    setLang('zh');
  }, [setLang]);
  return <Navigate to="/" replace />;
};

const FilRedirectPage: React.FC = () => {
  const { setLang } = useLanguage();
  useEffect(() => {
    setLang('fil');
  }, [setLang]);
  return <Navigate to="/" replace />;
};

const AppRoutes: React.FC = () => (
  <div className="cb-app-shell">
    <ScrollToTop />
    <Header />
    <main>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/zh" element={<ZhRedirectPage />} />
        <Route path="/fil" element={<FilRedirectPage />} />
        <Route path="/product-page/ai-calculator-with-camera" element={<ProductPlusPage />} />
        <Route
          path="/product-page/cryptiva-bits-legacy-product"
          element={<Navigate to="/product-page/ai-calculator-with-camera" replace />}
        />
        <Route
          path="/product-page/7-cal-legacy-product"
          element={<Navigate to="/product-page/ai-calculator-with-camera" replace />}
        />
        <Route path="/pricing-plans/list" element={<PricingPlansPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/importantnotice" element={<ImportantNoticePage />} />
        <Route path="/patch-note" element={<PatchNotePage />} />
        <Route path="/full-patch-notes" element={<FullPatchNotesPage />} />
        <Route path="/u7a93-fxr82kp4m-9dqe6z-sn0jh" element={<UserManualPage />} />
        <Route path="/s/f/why-can-t-my-7-cal" element={<Guide4GPage />} />
        <Route path="/s/f/why-can-t-my-cryptiva-bits" element={<Guide4GPage />} />
        <Route path="/cart-page" element={<CartPage />} />
        <Route path="/blazen" element={<AdminPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPage />} />
        <Route path="/shipping-policy" element={<ShippingPage />} />
        <Route path="/return-refund-warranty-policy" element={<ReturnPolicyPage />} />
        <Route path="/ai-plan-policy" element={<AiPlanPolicyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
    <Footer />
    <ChatBotWidget />
    <CartToast />
    <GlobalModals />
  </div>
);

export default function App() {
  return (
    <LanguageProvider>
      <CurrencyProvider>
        <CartProvider>
          <ModalProvider>
            <AppRoutes />
          </ModalProvider>
        </CartProvider>
      </CurrencyProvider>
    </LanguageProvider>
  );
}
