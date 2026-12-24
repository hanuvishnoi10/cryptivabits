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
                href="https://discord.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Cryptiva Bits Discord"
              >
                <img src="/media/img/11062b_06b8fba6b104430da4abdb0c1ac35673~mv2.png" alt="Discord" />
              </a>
              <a
                href="https://www.tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Cryptiva Bits TikTok"
              >
                <img src="/media/img/11062b_7edd292d29b34c309100535a26dc5033~mv2.png" alt="TikTok" />
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Cryptiva Bits YouTube"
              >
                <img src="/media/img/11062b_c67939a99eaf442d95d3f851857ceedf~mv2.png" alt="YouTube" />
              </a>
              <a
                href="https://www.instagram.com/cryptivabits/"
                target="_blank"
                rel="noreferrer"
                aria-label="Cryptiva Bits Instagram @cryptivabits"
              >
                <img src="/media/img/11062b_603340b7bcb14e7785c7b65b233cd9f9~mv2.png" alt="Instagram" />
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
              <Link to="/product-page/cryptiva-bits-legacy-product">
                {t('Legacy Product', '初代經典產品')}
              </Link>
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
              <a href="tel:+639481466045">
                {t('Phone / WhatsApp: +63 948 146 6045', '電話 / WhatsApp：+63 948 146 6045')}
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noreferrer"
                className="cb-footer-support-row"
              >
                <img src="/media/img/11062b_adb5b939714d4b898142c8bff0cc9346~mv2.png" alt="Discord" />
                <span>{t('Discord - Faster help & support tickets', 'Discord - 快速協助與工單支援')}</span>
              </a>
              <a href="mailto:support@cryptivabits.com">
                {t('Email: support@cryptivabits.com · 11:00–20:00 HKT', '電郵：support@cryptivabits.com · 11:00–20:00 HKT')}
              </a>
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
