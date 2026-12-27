import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="cb-subpage" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', padding: '48px 24px' }}>
        <h1 style={{ fontSize: 64, fontWeight: 700, margin: '0 0 10px', color: '#141413' }}>
          404
        </h1>
        <h2 style={{ fontSize: 28, margin: '0 0 14px', color: '#141413' }}>
          Error 404: Page Not Found
        </h2>
        <p style={{ color: '#575550', margin: '0 0 28px', fontSize: 16 }}>
          {t(
            'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.',
            '您尋找的頁面可能已移除、更名或暫時無法使用。',
          )}
        </p>
        <Link to="/" className="cb-btn-primary">
          {t('Return Home', '返回首頁')}
        </Link>
      </div>
    </div>
  );
};
