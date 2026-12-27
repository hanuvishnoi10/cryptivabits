import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { useModals } from '../context/ModalContext';
import { useLanguage } from '../context/LanguageContext';

export const GlobalModals: React.FC = () => {
  const {
    loginOpen,
    setLoginOpen,
    loginAs,
    activeVideo,
    setActiveVideo,
    notifyProduct,
    setNotifyProduct,
    enlargeImage,
    setEnlargeImage,
  } = useModals();
  const { t } = useLanguage();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  return (
    <>
      {/* Log In Modal */}
      {loginOpen && (
        <div className="cb-modal-backdrop" onClick={() => setLoginOpen(false)}>
          <div
            className="cb-modal-card"
            style={{ maxWidth: 440, padding: '38px 32px' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Log In"
          >
            <button
              type="button"
              onClick={() => setLoginOpen(false)}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: '#141413',
              }}
            >
              <X size={22} />
            </button>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <img
                src="/media/brand/logo-nav.png"
                alt="Cryptiva Bits"
                style={{ width: 52, height: 52, borderRadius: 8, margin: '0 auto 12px' }}
              />
              <h2 style={{ margin: '0 0 6px', fontSize: 26, color: '#141413' }}>
                {t('Log In', '會員登入')}
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: '#575550' }}>
                {t(
                  'Access your Cryptiva Bits Backend Panel, Credits & Orders',
                  '登入您的 Cryptiva Bits 後台控制面板、AI 點數與訂單紀錄'
                )}
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) {
                  loginAs(email.trim());
                  setEmail('');
                  setPassword('');
                }
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                  {t('Email', '電子郵件')}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  style={{
                    width: '100%',
                    height: 42,
                    padding: '0 12px',
                    borderRadius: 8,
                    border: '1px solid #C6C2B8',
                    fontSize: 15,
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                  {t('Password', '密碼')}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: '100%',
                    height: 42,
                    padding: '0 12px',
                    borderRadius: 8,
                    border: '1px solid #C6C2B8',
                    fontSize: 15,
                  }}
                />
              </div>
              <button type="submit" className="cb-btn-primary" style={{ width: '100%', marginTop: 8 }}>
                {t('Log In', '登入')}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* VOD Lightbox Modal */}
      {activeVideo && (
        <div className="cb-modal-backdrop" onClick={() => setActiveVideo(null)}>
          <div
            className="cb-modal-card"
            style={{ maxWidth: 1020, background: '#181122', color: '#FFFFFF', overflow: 'hidden' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                zIndex: 10,
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: 'none',
                background: 'rgba(255,255,255,0.14)',
                color: '#FFFFFF',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={20} />
            </button>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
              }}
            >
              <div style={{ background: '#000', display: 'flex', alignItems: 'center' }}>
                <video
                  src={activeVideo.videoSrc}
                  poster={activeVideo.thumbSrc}
                  controls
                  autoPlay
                  playsInline
                  style={{ width: '100%', maxHeight: '72vh', display: 'block' }}
                />
              </div>
              <div style={{ padding: '28px 26px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ fontSize: 12, color: '#D9481E', fontWeight: 700, letterSpacing: '0.06em' }}>
                  CRYPTIVA BITS SHOWCASE · {activeVideo.durationStr}
                </div>
                <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: '#FFFFFF' }}>
                  {activeVideo.title}
                </h2>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: '#D8D5CD', whiteSpace: 'pre-line' }}>
                  {activeVideo.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notify When Available Modal */}
      {notifyProduct && (
        <div
          className="cb-modal-backdrop"
          onClick={() => {
            setNotifyProduct(null);
            setNotifySubmitted(false);
          }}
        >
          <div
            className="cb-modal-card"
            style={{ maxWidth: 460, padding: '36px 32px' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Notify when available"
          >
            <button
              type="button"
              onClick={() => {
                setNotifyProduct(null);
                setNotifySubmitted(false);
              }}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: '#141413',
              }}
            >
              <X size={20} />
            </button>

            {notifySubmitted ? (
              <div style={{ textAlign: 'center', padding: '12px 0' }}>
                <CheckCircle2 size={44} color="#141413" style={{ margin: '0 auto 12px' }} />
                <h3 style={{ margin: '0 0 8px', fontSize: 22 }}>
                  {t("You're on the list!", '已成功加入通知名單！')}
                </h3>
                <p style={{ margin: 0, fontSize: 15, color: '#575550' }}>
                  {t(
                    `We will email ${notifyEmail} as soon as ${notifyProduct.title} (${notifyProduct.variant}) is back in stock.`,
                    `一旦 ${notifyProduct.title} (${notifyProduct.variant}) 補貨上架，我們將立即發送電郵至 ${notifyEmail} 通知您。`
                  )}
                </p>
              </div>
            ) : (
              <>
                <h2 style={{ margin: '0 0 10px', fontSize: 24, fontWeight: 700, color: '#141413' }}>
                  {t('Notify when available', '貨到通知')}
                </h2>
                <p style={{ margin: '0 0 20px', fontSize: 15, color: '#575550', lineHeight: 1.5 }}>
                  {t(
                    'Enter your email address and you’ll be notified when this product is back in stock.',
                    '請輸入您的電子郵件，產品補貨後我們將第一時間通知您。'
                  )}
                </p>
                <div
                  style={{
                    background: '#F4F3EF',
                    borderRadius: 8,
                    padding: '10px 14px',
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 16,
                  }}
                >
                  {notifyProduct.title} — {notifyProduct.variant}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (notifyEmail.trim()) setNotifySubmitted(true);
                  }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <input
                    type="email"
                    required
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    placeholder={t('Enter email address', '輸入電子郵件')}
                    style={{
                      width: '100%',
                      height: 44,
                      padding: '0 14px',
                      borderRadius: 8,
                      border: '1px solid #C6C2B8',
                      fontSize: 15,
                    }}
                  />
                  <button type="submit" className="cb-btn-primary" style={{ width: '100%' }}>
                    {t('Submit', '提交')}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Enlarge Image Modal */}
      {enlargeImage && (
        <div className="cb-modal-backdrop" onClick={() => setEnlargeImage(null)}>
          <div
            style={{ position: 'relative', maxWidth: '92vw', maxHeight: '92vh' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setEnlargeImage(null)}
              aria-label="Close image preview"
              style={{
                position: 'absolute',
                top: -14,
                right: -14,
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: 'none',
                background: '#FFFFFF',
                color: '#141413',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
              }}
            >
              <X size={20} />
            </button>
            <img
              src={enlargeImage}
              alt="Enlarged product view"
              style={{
                maxWidth: '90vw',
                maxHeight: '88vh',
                borderRadius: 4,
                background: '#FFFFFF',
                objectFit: 'contain',
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};
