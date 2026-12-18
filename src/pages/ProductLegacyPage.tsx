import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useModals } from '../context/ModalContext';

const LEGACY_GALLERY = [
  { src: '/media/brand/legacy-1.jpg', alt: 'Cryptiva Bits Classic Studio Photo' },
  { src: '/media/img/74a8a2_231daa9174c342108c77ef61de04a677~mv2.jpg', alt: 'AI Interaction & Smart Typing' },
  { src: '/media/img/74a8a2_b17ea58bc24b4ba69e9643ee925c59c1~mv2.png', alt: '2K Camera on Cryptiva Bits' },
  { src: '/media/img/74a8a2_55b384c638c74da2bcf5aa8ffb534849~mv2.jpg', alt: 'WiFi & 4G Version Comparison' },
  { src: '/media/img/74a8a2_97ebe001484a472cad085d81fb4d937d~mv2.png', alt: 'XTAR AAA vs Built-in Battery' },
  { src: '/media/img/74a8a2_31dd62ae981946f0b67161e02df85a9f~mv2.jpg', alt: 'KK-82MS-D Scientific Form Factor' },
  { src: '/media/img/74a8a2_c81eecfdbceb444d8e3da103c20a8915~mv2.png', alt: 'Real LCD Output' },
  { src: '/media/img/74a8a2_bcb8eef70d4a482095aad956973ccd77~mv2.png', alt: 'Batch Transition Notice' },
];

const LEGACY_VARIANTS = [
  { id: 'aaa', label: 'WiFi (XTAR 1620mWh AAA)', price: 229.99 },
  { id: 'builtin', label: 'WiFi (Built-in Battery)', price: 229.99 },
  { id: '4g', label: 'WiFi+4G (IoT SIM Card Required)', price: 299.99 },
];

export const ProductLegacyPage: React.FC = () => {
  const { t } = useLanguage();
  const { setEnlargeImage } = useModals();

  const [imgIdx, setImgIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(LEGACY_VARIANTS[1]);
  const [openAcc, setOpenAcc] = useState<number | null>(0);

  const accordions = [
    {
      title: 'PRODUCT INFO',
      body: 'The original Cryptiva Bits AI Scientific Calculator powered by dual-core architecture and 2K camera.',
    },
    {
      title: 'SHIPPING INFO',
      body: 'Legacy hardware is discontinued and no longer ships. Please upgrade to Cryptiva Bits+ for current availability.',
    },
    {
      title: 'RETURN & REFUND POLICY',
      body: 'Existing units remain covered under their 6-month hardware warranty window from date of delivery.',
    },
    {
      title: 'XTAR 1620mWh AAA BATTERY NOTICE',
      body: 'The XTAR 1620mWh AAA variant has been permanently discontinued in favor of safer, higher-capacity built-in rechargeable lithium batteries.',
    },
    {
      title: 'DISCLAIMER',
      body: 'This is a productivity tool. Any illegal activity is strictly prohibited.',
    },
    {
      title: 'BATTERY LIFE',
      body: 'Built-in rechargeable version supports multi-hour Wi-Fi & standby sessions.',
    },
    {
      title: 'SPECIFICATIONS',
      body: 'Wi-Fi 5 (2.4 GHz), 2K (5 MP) Camera, Dual-Core processor, Classic KK-82MS-D housing.',
    },
    {
      title: 'DATA SECURITY',
      body: 'Your data is fully secure using SHA-256 encryption and MQTTS/HTTPS protocols.',
    },
  ];

  return (
    <div className="cb-subpage">
      <div className="cb-subpage-inner" style={{ maxWidth: 1120 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 24,
            fontSize: 14,
            color: '#5C5168',
          }}
        >
          <div>
            <Link to="/" style={{ textDecoration: 'underline' }}>
              {t('Home', '首頁')}
            </Link>{' '}
            / <span style={{ color: '#281A39', fontWeight: 600 }}>Cryptiva Bits (Legacy Product)</span>
          </div>
          <Link
            to="/product-page/ai-calculator-with-camera"
            style={{ color: '#281A39', fontWeight: 700, textDecoration: 'underline' }}
          >
            {t('Explore New Cryptiva Bits+ →', '探索全新 Cryptiva Bits+ →')}
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 48,
            alignItems: 'start',
          }}
        >
          <div>
            <div
              style={{
                position: 'relative',
                background: '#FFFFFF',
                borderRadius: 16,
                overflow: 'hidden',
                boxShadow: '0 8px 26px rgba(40, 26, 57, 0.08)',
              }}
            >
              <img
                src={LEGACY_GALLERY[imgIdx].src}
                alt={LEGACY_GALLERY[imgIdx].alt}
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'contain', background: '#F7F7F7' }}
              />
              <button
                type="button"
                aria-label="Enlarge image"
                onClick={() => setEnlargeImage(LEGACY_GALLERY[imgIdx].src)}
                style={{
                  position: 'absolute',
                  top: 14,
                  right: 14,
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'rgba(255,255,255,0.9)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Maximize2 size={17} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setImgIdx((p) => (p - 1 + LEGACY_GALLERY.length) % LEGACY_GALLERY.length)
                }
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'rgba(255,255,255,0.88)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() => setImgIdx((p) => (p + 1) % LEGACY_GALLERY.length)}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'rgba(255,255,255,0.88)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '14px 2px' }}>
              {LEGACY_GALLERY.map((g, i) => (
                <button
                  key={g.src}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  style={{
                    flex: '0 0 80px',
                    height: 58,
                    padding: 2,
                    borderRadius: 8,
                    border: i === imgIdx ? '2px solid #281A39' : '1px solid #D5D2DA',
                    background: '#FFFFFF',
                    cursor: 'pointer',
                  }}
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 5 }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h1 style={{ fontSize: 32, fontWeight: 700, margin: '0 0 8px', color: '#281A39' }}>
              Cryptiva Bits (Legacy Product)
            </h1>
            <div style={{ fontSize: 26, fontWeight: 700, marginBottom: 14 }}>
              ${selectedVariant.price.toFixed(2)}
            </div>

            <div
              style={{
                background: '#FCECEC',
                color: '#8C1D1D',
                padding: '12px 16px',
                borderRadius: 10,
                fontSize: 14.5,
                fontWeight: 600,
                marginBottom: 22,
              }}
            >
              The Original Cryptiva Bits is no longer available for purchase. Please check out{' '}
              <Link to="/product-page/ai-calculator-with-camera" style={{ textDecoration: 'underline' }}>
                Cryptiva Bits+
              </Link>
              .
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              {LEGACY_VARIANTS.map((v) => {
                const active = v.id === selectedVariant.id;
                return (
                  <label
                    key={v.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '11px 15px',
                      borderRadius: 10,
                      border: active ? '2px solid #281A39' : '1px solid #C3BFC7',
                      background: '#FFFFFF',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <input
                        type="radio"
                        name="legacy-variant"
                        checked={active}
                        onChange={() => setSelectedVariant(v)}
                        style={{ accentColor: '#281A39' }}
                      />
                      {v.label}
                    </span>
                    <span>${v.price.toFixed(2)}</span>
                  </label>
                );
              })}
            </div>

            <button
              type="button"
              disabled
              className="cb-btn-primary"
              style={{ width: '100%', opacity: 0.5, marginBottom: 28 }}
            >
              Discontinued · Out of Stock
            </button>

            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 14,
                border: '1px solid rgba(40, 26, 57, 0.08)',
                overflow: 'hidden',
              }}
            >
              {accordions.map((acc, i) => (
                <div
                  key={acc.title}
                  style={{ borderBottom: i < accordions.length - 1 ? '1px solid #EAE6EE' : 'none' }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenAcc(openAcc === i ? null : i)}
                    style={{
                      width: '100%',
                      padding: '15px 18px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: 'transparent',
                      border: 'none',
                      fontWeight: 700,
                      fontSize: 13.5,
                      color: '#281A39',
                      cursor: 'pointer',
                    }}
                  >
                    <span>{acc.title}</span>
                    <ChevronDown
                      size={17}
                      style={{ transform: openAcc === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                    />
                  </button>
                  {openAcc === i && (
                    <div style={{ padding: '0 18px 16px', fontSize: 14, color: '#5C5168', lineHeight: 1.6 }}>
                      {acc.body}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section
          style={{
            marginTop: 54,
            background: '#FFFFFF',
            borderRadius: 16,
            padding: '32px',
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: 24 }}>Reviews</h2>
          <p style={{ margin: 0, color: '#8F8898' }}>No Reviews Yet</p>
        </section>
      </div>
    </div>
  );
};
