import React from 'react';
import { Link } from 'react-router-dom';
import { PaymentBadges, UpArrowIcon } from '../data/svgs';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="cb-footer">
      <div className="cb-footer-inner">
        <PaymentBadges />

        <div className="cb-footer-cols">
          {/* Column 1: Follow Us */}
          <div className="cb-footer-col">
            <h4>{t('Follow Us', '追蹤我們')}</h4>
            <div className="cb-footer-social-grid">
              <a
                href="https://www.instagram.com/cryptivabits/"
                target="_blank"
                rel="noreferrer"
                aria-label="Cryptiva Bits Instagram @cryptivabits"
              >
                <img src="/media/img/11062b_603340b7bcb14e7785c7b65b233cd9f9~mv2.png" alt="Instagram" />
              </a>
              <a
                href="https://wa.me/639481466045"
                target="_blank"
                rel="noreferrer"
                aria-label="Cryptiva Bits WhatsApp Chat"
                style={{ background: '#25D366', color: '#FFFFFF', borderRadius: 8 }}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Resources */}
          <div className="cb-footer-col">
            <h4>{t('Resources', '資源')}</h4>
            <div className="cb-footer-links">
              <Link to="/patch-note">{t('Patch Notes', '更新日誌')}</Link>
              <Link to="/u7a93-fxr82kp4m-9dqe6z-sn0jh">
                {t('Cryptiva Bits User Manual', 'Cryptiva Bits 使用手冊')}
              </Link>
              <Link to="/importantnotice">{t('Launch Overview', '首發回顧與公告')}</Link>
            </div>
          </div>

          {/* Column 3: Policies */}
          <div className="cb-footer-col">
            <h4>{t('Policies', '條款與政策')}</h4>
            <div className="cb-footer-links">
              <Link to="/terms-and-conditions">{t('Terms & Conditions', '服務條款')}</Link>
              <Link to="/privacy-policy">{t('Privacy Policy', '隱私權政策')}</Link>
              <Link to="/shipping-policy">{t('Shipping Policy', '運送政策')}</Link>
              <Link to="/return-refund-warranty-policy">
                {t('Return, Refund & Warranty', '退貨、退款與保固')}
              </Link>
              <Link to="/ai-plan-policy">
                {t('AI Plan & Acceptable Use', 'AI 方案與使用規範', 'Planong AI at Patakaran sa Paggamit')}
              </Link>
            </div>
          </div>

          {/* Column 4: Support */}
          <div className="cb-footer-col">
            <h4>{t('Support', '客戶支援')}</h4>
            <div className="cb-footer-links">
              <Link to="/faq">{t('FAQ', '常見問題')}</Link>
              <Link to="/contact">{t('Contact Us', '聯絡我們')}</Link>
              <a
                href="https://www.instagram.com/cryptivabits/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram: @cryptivabits
              </a>
              <a
                href="https://wa.me/639481466045"
                target="_blank"
                rel="noreferrer"
              >
                {t('WhatsApp Chat: +63 948 146 6045', 'WhatsApp 客服：+63 948 146 6045', 'WhatsApp Chat: +63 948 146 6045')}
              </a>
              <span style={{ fontSize: 13.5, opacity: 0.85 }}>
                {t('Support Hours: Mon–Sat · 08:30–17:30 IST', '服務時間：週一至週六 · 08:30–17:30 IST', 'Oras ng Suporta: Lun–Sab · 08:30–17:30 IST')}
              </span>
            </div>
          </div>
        </div>

        <div className="cb-footer-bottom">
          <div className="cb-footer-copy">
            <span>{t('The 1st AI calculator with camera since 2025', '2025 年起首款搭載鏡頭的 AI 計算機')}</span>
            <span>© 2025-2026 CRYPTIVA BITS LIMITED. {t('All rights reserved.', '版權所有。')}</span>
          </div>
          <button
            type="button"
            className="cb-up-btn"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            title="Up"
          >
            <UpArrowIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
