import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Maximize2, ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';
import { useModals } from '../context/ModalContext';

const GALLERY_IMAGES = [
  {
    src: '/media/img/74a8a2_f913466bf7bf4710b94ab049e1f027f2~mv2.jpg',
    alt: 'Cryptiva Bits+ Scientific Calculator with 4K Camera',
  },
  {
    src: '/media/brand/plus-2-ai-features.webp',
    alt: 'Cryptiva Bits+ AI Features',
  },
  {
    src: '/media/brand/plus-3-camera.webp',
    alt: 'Cryptiva Bits+ 4K Camera',
  },
  {
    src: '/media/brand/plus-4-other-features.webp',
    alt: 'Cryptiva Bits+ Other Features',
  },
  {
    src: '/media/brand/plus-5-tech-specs.webp',
    alt: 'Cryptiva Bits+ Tech Specs',
  },
  {
    src: '/media/brand/plus-7-comparison.webp',
    alt: 'Cryptiva Bits vs. Cryptiva Bits+',
  },
  {
    src: '/media/brand/legacy-1.jpg',
    alt: 'Cryptiva Bits (Legacy Product)',
  },
];

interface Variant {
  id: string;
  productName: string;
  label: string;
  zhLabel: string;
  filLabel: string;
  price: number;
  image: string;
  galleryIndex: number;
}

const VARIANTS: Variant[] = [
  {
    id: 'wifi',
    productName: 'Cryptiva Bits+',
    label: 'Cryptiva Bits+ (Standard Scientific Calculator)',
    zhLabel: 'Cryptiva Bits+（標準科學計算機）',
    filLabel: 'Cryptiva Bits+ (Standard na Scientific Calculator)',
    price: 60,
    image: '/media/img/74a8a2_f913466bf7bf4710b94ab049e1f027f2~mv2.jpg',
    galleryIndex: 0,
  },
  {
    id: 'legacy',
    productName: 'Cryptiva Bits (Legacy Product)',
    label: 'Cryptiva Bits (Legacy Product)',
    zhLabel: 'Cryptiva Bits (初代經典版)',
    filLabel: 'Cryptiva Bits (Legacy Model)',
    price: 100,
    image: '/media/brand/legacy-1.jpg',
    galleryIndex: 6,
  },
];

const VARIANT_FEATURES: Record<string, string[]> = {
  wifi: [
    'Real calculator hardware supporting full scientific functions',
    'AI Assistant (GPT6.2 Astra, Gemini 4 Neon, Claude Fable 5.2 & more)',
    'Online Search, Custom Prompts, Upload PDF files to AI & Custom AI API integration',
    'Web-to-Calculator Chatroom & Cloud File Viewer with LaTeX equation support',
  ],
  legacy: [
    'Real calculator hardware supporting full scientific functions',
    'AI Assistant built-in (GPT6.2 Astra, Gemini 4 Neon, Claude Fable 5.2 & more)',
    '4K Autofocus Rear Camera + Live Camera Preview & Image Preview',
    'Dual-band Wi-Fi 6 (2.4 / 5 GHz) & Optional 4G LTE CAT-1',
    'Online Search, Custom Prompts, Upload PDF files to AI & Custom AI API integration',
    'Web-to-Calculator Chatroom & Cloud File Viewer with LaTeX equation support',
  ],
};

interface Review {
  id: string;
  author: string;
  date: string;
  rating: number;
  verified: boolean;
  title?: string;
  body: string;
  photo?: string;
  reply?: { date: string; body: string };
}

const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Ravid Elad',
    date: 'Mar 04, 2026',
    rating: 5,
    verified: true,
    title: 'Perfect product',
    body: 'I’ve been using the Cryptiva Bits AI Calculator for a bit now and it’s honestly a game changer. It solves equations smoothly and actually breaks down the steps clearly so you understand what’s going on instead of just spitting out a number. Super helpful for algebra, calculus, and checking homework without wasting time. The interface is clean and easy to use, and it feels responsive and reliable. Definitely recommend it for students or anyone who wants an extra boost with math.',
    photo: '/media/img/74a8a2_2f105bc311d64189b71da5082909e5a4~mv2.jpg',
    reply: {
      date: 'Mar 05, 2026',
      body: 'Thank you so much for your wonderful review! We’re thrilled to hear that Cryptiva Bits is helpful for your studies and makes solving equations easier. Your support means the world to us. Wishing you all the best with your studies!',
    },
  },
  {
    id: 'r2',
    author: 'Carla Pérez',
    date: 'Mar 03, 2026',
    rating: 5,
    verified: true,
    body: 'This calculator is amazing. Even though its memory limit is 5 rounds of context, I am happy about that. I am excited to test it with GPT 6.2!',
    reply: {
      date: 'Mar 04, 2026',
      body: 'Thank you so much for your great feedback! We’re glad to hear you’re enjoying the calculator. Exciting times ahead with GPT 6.2—hope you have a wonderful experience testing it out!',
    },
  },
  {
    id: 'r3',
    author: 'S. V.',
    date: 'Feb 01, 2026',
    rating: 5,
    verified: true,
    title: 'Perfect',
    body: 'Super responsive team on WhatsApp when I have questions or requests. The product itself exceeded my expectations. It works amazingly. Keep up the great work!',
    reply: {
      date: 'Feb 02, 2026',
      body: 'Thanks so much for your wonderful feedback! We’re always here on WhatsApp to assist you, and we’re really glad you’re happy with how the product works. Thank you for the support!',
    },
  },
  {
    id: 'r4',
    author: 'MZZ',
    date: 'Jan 30, 2026',
    rating: 5,
    verified: true,
    title: 'Good',
    body: 'Great tool and fun',
    reply: {
      date: 'Jan 30, 2026',
      body: 'Thanks for your review! We are glad that you find it helpful.',
    },
  },
];

export const ProductPlusPage: React.FC = () => {
  const { t } = useLanguage();
  const { currency, formatPrice } = useCurrency();
  const { addItem } = useCart();
  const { setEnlargeImage, setNotifyProduct } = useModals();
  const [searchParams] = useSearchParams();
  const addedPlan = searchParams.get('addedPlan');

  const [imgIdx, setImgIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<Variant>(VARIANTS[0]);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [openAcc, setOpenAcc] = useState<number | null>(0);
  const [filterRating, setFilterRating] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recent');
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviews, setReviews] = useState<Review[]>(REVIEWS);
  const [newName, setNewName] = useState('');
  const [newBody, setNewBody] = useState('');

  const accordions = [
    {
      title: t('PRODUCT INFO', '產品資訊'),
      body: (
        <>
          <p>
            {selectedVariant.id === 'legacy'
              ? 'Looks like a standard KK-82MS-D, but hides a quad-core CPU, 4K autofocus camera, Wi-Fi 6 / 4G LTE, and built-in AI integration inside.'
              : 'Standard scientific calculator hardware paired with separate AI Assistant access for algebra, calculus, and everyday study calculations.'}
          </p>
          <p>
            <Link to="/importantnotice" style={{ color: '#141413', textDecoration: 'underline', fontWeight: 600 }}>
              Click here to learn about Cryptiva Bits →
            </Link>
          </p>
        </>
      ),
    },
    {
      title: t('SHIPPING INFO', '運送資訊'),
      body: (
        <p>
          All orders are dispatched in 2–5 business days. Most regions arrive within 5–12 business days after dispatch. Please see our{' '}
          <Link to="/shipping-policy" style={{ textDecoration: 'underline', fontWeight: 600 }}>
            Shipping Policy
          </Link>{' '}
          for regional delivery estimates.
        </p>
      ),
    },
    {
      title: t('RETURN & REFUND POLICY', '退貨與退款政策'),
      body: (
        <p>
          Enjoy a 7-day return &amp; refund window and a 6-month hardware warranty on all calculator units. Digital AI Credits and Plans are non-refundable once delivered. See{' '}
          <Link to="/return-refund-warranty-policy" style={{ textDecoration: 'underline', fontWeight: 600 }}>
            Return, Refund &amp; Warranty Policy
          </Link>
          .
        </p>
      ),
    },
    {
      title: t('DISCLAIMER', '免責聲明'),
      body: (
        <p>
          Cryptiva Bits+ is designed strictly as an educational productivity and study tool. Academic integrity rules vary by institution; users are responsible for complying with local regulations and examination policies. Any illegal activity is strictly prohibited.
        </p>
      ),
    },
    {
      title: t('BATTERY LIFE', '電池續航'),
      body: (
        <p>
          1200mAh built-in rechargeable battery. Up to 19.5 hours (No Network), up to 6 hours on Wi-Fi, or up to 8 hours on Bluetooth / 4G standby.
        </p>
      ),
    },
    {
      title: t('SPECIFICATIONS', '詳細規格'),
      body: (
        <p>
          Processor: Quad-Core · Network: Wi-Fi 6 (2.4/5 GHz), Bluetooth, optional 4G LTE (CAT-1) · Camera: 4K (8 MP) w/ autofocus · Dimensions: 150 × 81 × 18 mm · Weight: Approx. 130g · Operating Temp: 0°C to 40°C.
        </p>
      ),
    },
    {
      title: t('DATA SECURITY', '資料安全'),
      body: (
        <p>
          Your data is fully secure. We used SHA-256 encryption and MQTTS/HTTPS protocols to ensure data protection. More details -{' '}
          <Link to="/privacy-policy" style={{ textDecoration: 'underline', fontWeight: 600 }}>
            Privacy Policy
          </Link>
          .
        </p>
      ),
    },
  ];

  const displayedReviews = reviews
    .filter((r) => (filterRating === 'all' ? true : r.rating === Number(filterRating)))
    .sort((a, b) => (sortBy === 'high' ? b.rating - a.rating : 0));

  return (
    <div className="cb-subpage cb-product-page-wrap" style={{ background: '#F4F3EF' }}>
      <div className="cb-subpage-inner" style={{ maxWidth: 1120 }}>
        {/* Breadcrumb */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 24,
            fontSize: 14,
            color: '#575550',
          }}
        >
          <div>
            <Link to="/" style={{ textDecoration: 'underline' }}>
              {t('Home', '首頁')}
            </Link>{' '}
            / <span style={{ color: '#141413', fontWeight: 600 }}>Cryptiva Bits</span>
          </div>
        </div>

        {addedPlan && (
          <div
            style={{
              background: '#EBF7EE',
              border: '1px solid #B7E1C4',
              color: '#19703B',
              borderRadius: 4,
              padding: '12px 16px',
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: 14.5,
              fontWeight: 600,
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={18} />
              {t(
                `Cryptiva Bits+ has been added to your cart (selected alongside ${addedPlan}).`,
                `已將 Cryptiva Bits+ 加入購物車（搭配您選擇的 ${addedPlan}）。`,
                `Naidagdag na ang Cryptiva Bits+ sa iyong cart (kasama ang napiling ${addedPlan}).`,
              )}
            </span>
            <Link to="/cart-page" style={{ textDecoration: 'underline', color: '#19703B', fontWeight: 700 }}>
              {t('View Cart →', '前往購物車 →', 'Tingnan ang Cart →')}
            </Link>
          </div>
        )}

        {/* Main 2-column Product Showcase */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
            gap: 'clamp(24px, 4vw, 48px)',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Interactive Gallery + Long Description */}
          <div>
            <div
              style={{
                position: 'relative',
                background: '#FFFFFF',
                borderRadius: 4,
                overflow: 'hidden',
                boxShadow: '0 8px 26px rgba(20, 20, 19, 0.08)',
                border: '1px solid rgba(20, 20, 19, 0.06)',
              }}
            >
              <img
                src={GALLERY_IMAGES[imgIdx].src}
                alt={GALLERY_IMAGES[imgIdx].alt}
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'contain', background: '#F7F7F7' }}
              />
              <button
                type="button"
                aria-label="Enlarge product image"
                onClick={() => setEnlargeImage(GALLERY_IMAGES[imgIdx].src)}
                style={{
                  position: 'absolute',
                  top: 14,
                  right: 14,
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'rgba(255,255,255,0.9)',
                  color: '#141413',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.14)',
                }}
              >
                <Maximize2 size={17} />
              </button>

              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setImgIdx((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)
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
                aria-label="Next image"
                onClick={() => setImgIdx((prev) => (prev + 1) % GALLERY_IMAGES.length)}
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

            {/* Thumbnails */}
            <div
              style={{
                display: 'flex',
                gap: 10,
                overflowX: 'auto',
                padding: '14px 2px 8px',
              }}
            >
              {GALLERY_IMAGES.map((g, i) => (
                <button
                  key={g.src}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  style={{
                    flex: '0 0 82px',
                    height: 60,
                    padding: 2,
                    borderRadius: 8,
                    border: i === imgIdx ? '2px solid #141413' : '1px solid #D8D5CD',
                    background: '#FFFFFF',
                    cursor: 'pointer',
                    overflow: 'hidden',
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

            {/* Price directly below Images, followed by Model Features */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 4,
                padding: '22px 24px',
                marginTop: 18,
                boxShadow: '0 4px 16px rgba(20,20,19,0.05)',
                border: '1px solid rgba(20, 20, 19, 0.06)',
                color: '#141413',
                lineHeight: 1.68,
              }}
            >
              {/* Price + Name + Rating */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 10,
                  paddingBottom: 14,
                  marginBottom: 16,
                  borderBottom: '1px solid #D8D5CD',
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#575550', marginBottom: 4 }}>
                    {selectedVariant.productName}
                  </div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: '#141413', lineHeight: 1.1 }}>
                    {formatPrice(selectedVariant.price)}{' '}
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#575550' }}>{currency}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ display: 'flex', color: '#E8A317' }}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <a href="#reviews" style={{ fontSize: 13, fontWeight: 600, color: '#575550', textDecoration: 'underline' }}>
                    5.0 (126)
                  </a>
                </div>
              </div>

              {/* Quick model switcher directly under price */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
                {VARIANTS.map((v) => {
                  const active = v.id === selectedVariant.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariant(v);
                        setImgIdx(v.galleryIndex);
                      }}
                      style={{
                        padding: '7px 14px',
                        borderRadius: 999,
                        border: active ? '2px solid #141413' : '1px solid #C6C2B8',
                        background: active ? '#141413' : '#FFFFFF',
                        color: active ? '#FFFFFF' : '#141413',
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {v.id === 'wifi' ? 'Bits+' : 'Legacy'} · {formatPrice(v.price)}
                    </button>
                  );
                })}
              </div>

              <p style={{ fontWeight: 700, fontSize: 16.5, margin: '0 0 8px' }}>
                ✨ Purchase {selectedVariant.productName} now &amp; Get a Free 365-Day AI Plan ({formatPrice(20, { compactWhole: true })} value)!
              </p>
              <p style={{ margin: '0 0 16px', fontSize: 14, color: '#575550' }}>
                Just enter your device ID on the backend panel to claim your plan after purchase! (Note: the AI Plan period begins upon purchase.)
              </p>

              <p style={{ fontWeight: 700, fontSize: 16, margin: '0 0 10px' }}>
                🚀 {selectedVariant.id === 'legacy' ? 'Legacy' : 'Bits+'} Key Features:
              </p>
              <ul style={{ paddingLeft: 20, margin: '0 0 18px', fontSize: 15, color: '#3A3935' }}>
                {VARIANT_FEATURES[selectedVariant.id].map((feat) => (
                  <li key={feat} style={{ marginBottom: 4 }}>
                    {feat}
                  </li>
                ))}
              </ul>

              <p style={{ fontWeight: 700, fontSize: 15, margin: '0 0 6px' }}>📦 What’s Included:</p>
              <p style={{ margin: selectedVariant.id === 'legacy' ? '0 0 14px' : 0, fontSize: 15, color: '#3A3935' }}>
                1x {selectedVariant.productName} Calculator · 1x Charging Cable · Quick Start Access to User Manual
              </p>

              {selectedVariant.id === 'legacy' && (
                <>
                  <p style={{ fontWeight: 700, fontSize: 15, margin: '0 0 6px' }}>📱 4G Version SIM Guide:</p>
                  <p style={{ margin: 0, fontSize: 15, color: '#3A3935' }}>
                    For the WiFi+4G model, an IoT nano SIM card is required (not included).{' '}
                    <Link
                      to="/s/f/why-can-t-my-7-cal"
                      style={{ color: '#141413', fontWeight: 700, textDecoration: 'underline' }}
                    >
                      Read our 4G SIM Setup Guide →
                    </Link>
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Buy Box + Accordions */}
          <div>
            <h1 style={{ fontSize: 'clamp(28px, 4vw, 36px)', fontWeight: 700, margin: '0 0 8px', color: '#141413' }}>
              {selectedVariant.productName}
            </h1>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#141413', marginBottom: 14 }}>
              {formatPrice(selectedVariant.price)} <span style={{ fontSize: 14, color: '#575550' }}>{currency}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <div style={{ display: 'flex', color: '#E8A317' }}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={17} fill="currentColor" />
                ))}
              </div>
              <a href="#reviews" style={{ fontSize: 14, fontWeight: 600, color: '#575550', textDecoration: 'underline' }}>
                5.0 | 126 reviews
              </a>
            </div>

            {selectedVariant.id === 'legacy' && (
              <Link
                to="/s/f/why-can-t-my-7-cal"
                style={{
                  display: 'block',
                  padding: '10px 14px',
                  background: '#ECEAE4',
                  borderRadius: 4,
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: '#141413',
                  marginBottom: 20,
                }}
              >
                📶 WiFi+4G Model: Check supported IoT SIM requirements &amp; setup steps →
              </Link>
            )}

            {/* Variant Picker */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10, color: '#141413' }}>
                {t('Model', '型號')} *
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {VARIANTS.map((v) => {
                  const active = v.id === selectedVariant.id;
                  return (
                    <label
                      key={v.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        borderRadius: 4,
                        border: active ? '2px solid #141413' : '1px solid #C6C2B8',
                        background: active ? '#ECEAE4' : '#FFFFFF',
                        cursor: 'pointer',
                        fontWeight: active ? 700 : 500,
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <input
                          type="radio"
                          name="variant"
                          checked={active}
                          onChange={() => {
                            setSelectedVariant(v);
                            setImgIdx(v.galleryIndex);
                          }}
                          style={{ accentColor: '#141413' }}
                        />
                        {t(v.label, v.zhLabel, v.filLabel)}
                      </span>
                      <span>{formatPrice(v.price)}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{t('Quantity', '數量')} *</div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: '1px solid #C6C2B8',
                  borderRadius: 8,
                  background: '#FFFFFF',
                }}
              >
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{ padding: '8px 14px', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 18 }}
                >
                  −
                </button>
                <span style={{ padding: '0 14px', fontWeight: 600 }}>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  style={{ padding: '8px 14px', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 18 }}
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: '#19703B' }}>
                ● {t('In Stock · Available Now', '現貨供應中 · 可立即訂購', 'May Stock · Available Ngayon')}
              </div>
              <button
                type="button"
                className="cb-btn-primary"
                style={{ width: '100%', gap: 8 }}
                onClick={() => {
                  addItem({
                    id: `cryptiva-bits-${selectedVariant.id}`,
                    name: selectedVariant.productName,
                    variant: selectedVariant.label,
                    price: selectedVariant.price,
                    quantity: qty,
                    image: selectedVariant.image,
                  });
                  setJustAdded(true);
                  window.setTimeout(() => setJustAdded(false), 3500);
                }}
              >
                <ShoppingBag size={18} />
                <span>{t('Add to Cart', '加入購物車', 'Idagdag sa Cart')}</span>
              </button>
              {justAdded && (
                <Link
                  to="/cart-page"
                  style={{
                    textAlign: 'center',
                    fontSize: 14,
                    fontWeight: 700,
                    color: '#19703B',
                    textDecoration: 'underline',
                  }}
                >
                  {t('Added to Cart! View My Cart →', '已加入購物車！前往查看 →', 'Naidagdag sa Cart! Tingnan →')}
                </Link>
              )}
            </div>

            {/* Bundle & Delivery Disclosure Summary */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 4,
                border: '1px solid rgba(20, 20, 19, 0.1)',
                padding: '16px 18px',
                marginBottom: 22,
                fontSize: 13.5,
                lineHeight: 1.6,
                color: '#3A3935',
              }}
            >
              <div style={{ fontWeight: 700, color: '#141413', marginBottom: 6 }}>
                Scientific calculator with separate premium AI access
              </div>
              <ul style={{ margin: '0 0 8px', paddingLeft: 18 }}>
                <li><strong>Delivery in India:</strong> 1 to 28 calendar days from order confirmation (preparation, dispatch and transit combined).</li>
                <li><strong>No commercial warranty:</strong> Cryptiva does not offer a commercial warranty on custom orders. Your legal rights remain unchanged.</li>
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: 13, fontWeight: 600 }}>
                <Link to="/importantnotice" style={{ color: '#141413', textDecoration: 'underline' }}>
                  Product Disclosure
                </Link>
                <Link to="/terms-and-conditions" style={{ color: '#141413', textDecoration: 'underline' }}>
                  Terms &amp; Conditions (v2.0)
                </Link>
                <Link to="/ai-plan-policy" style={{ color: '#141413', textDecoration: 'underline' }}>
                  AI Plan Policy
                </Link>
              </div>
            </div>

            {/* 7 Accordions */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 4,
                border: '1px solid rgba(20, 20, 19, 0.08)',
                overflow: 'hidden',
              }}
            >
              {accordions.map((acc, i) => {
                const isOpen = openAcc === i;
                return (
                  <div
                    key={acc.title}
                    style={{
                      borderBottom: i < accordions.length - 1 ? '1px solid #D8D5CD' : 'none',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenAcc(isOpen ? null : i)}
                      style={{
                        width: '100%',
                        padding: '16px 20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: 'transparent',
                        border: 'none',
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: '0.03em',
                        color: '#141413',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 20px 18px', fontSize: 14.5, lineHeight: 1.65, color: '#3A3935' }}>
                        {acc.body}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <section
          id="reviews"
          style={{
            marginTop: 54,
            background: '#FFFFFF',
            borderRadius: 4,
            padding: 'clamp(22px, 4vw, 40px) clamp(18px, 4vw, 36px)',
            boxShadow: '0 4px 18px rgba(20, 20, 19, 0.06)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 18,
              borderBottom: '1px solid #D8D5CD',
              paddingBottom: 24,
              marginBottom: 26,
            }}
          >
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 700, margin: '0 0 8px', color: '#141413' }}>
                {t('Reviews', '用戶評價')}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 32, fontWeight: 700 }}>5.0</span>
                <div style={{ display: 'flex', color: '#E8A317' }}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                <span style={{ fontSize: 14, color: '#575550' }}>Based on 126 reviews</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <select
                value={filterRating}
                onChange={(e) => setFilterRating(e.target.value)}
                aria-label="Filter by rating"
                style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #C6C2B8', fontSize: 14 }}
              >
                <option value="all">Filter by Rating: All</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort reviews"
                style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #C6C2B8', fontSize: 14 }}
              >
                <option value="recent">Sort by: Most Recent</option>
                <option value="high">Sort by: Highest Rating</option>
              </select>

              <button
                type="button"
                className="cb-btn-secondary"
                onClick={() => setReviewFormOpen((v) => !v)}
              >
                {t('Leave a Review', '撰寫評價')}
              </button>
            </div>
          </div>

          {reviewFormOpen && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newName.trim() || !newBody.trim()) return;
                setReviews((prev) => [
                  {
                    id: `r-${Date.now()}`,
                    author: newName.trim(),
                    date: 'Dec 18, 2026',
                    rating: 5,
                    verified: true,
                    body: newBody.trim(),
                  },
                  ...prev,
                ]);
                setNewName('');
                setNewBody('');
                setReviewFormOpen(false);
              }}
              style={{
                background: '#F4F3EF',
                padding: 20,
                borderRadius: 4,
                marginBottom: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <input
                type="text"
                required
                placeholder="Your name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #C6C2B8' }}
              />
              <textarea
                required
                rows={3}
                placeholder="Share your experience with Cryptiva Bits+..."
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                style={{ padding: 12, borderRadius: 8, border: '1px solid #C6C2B8' }}
              />
              <div>
                <button type="submit" className="cb-btn-primary">
                  Submit Review
                </button>
              </div>
            </form>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {displayedReviews.map((rev) => (
              <div
                key={rev.id}
                style={{
                  borderBottom: '1px solid #E2DFD7',
                  paddingBottom: 22,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <strong style={{ fontSize: 16 }}>{rev.author}</strong>
                    {rev.verified && (
                      <span
                        style={{
                          fontSize: 12,
                          padding: '2px 8px',
                          borderRadius: 999,
                          background: '#EBF7EE',
                          color: '#19703B',
                          fontWeight: 600,
                        }}
                      >
                        Verified
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: 13, color: '#72706B' }}>{rev.date}</span>
                </div>

                <div style={{ display: 'flex', color: '#E8A317', margin: '6px 0 8px' }}>
                  {Array.from({ length: rev.rating }, (_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>

                {rev.title && (
                  <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 15 }}>{rev.title}</div>
                )}
                <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.6, color: '#3A3935' }}>
                  {rev.body}
                </p>

                {rev.photo && (
                  <img
                    src={rev.photo}
                    alt={`${rev.author} customer photo`}
                    onClick={() => setEnlargeImage(rev.photo!)}
                    style={{
                      width: 110,
                      height: 82,
                      objectFit: 'cover',
                      borderRadius: 8,
                      cursor: 'pointer',
                      marginBottom: 12,
                    }}
                  />
                )}

                {rev.reply && (
                  <div
                    style={{
                      background: '#F4F3EF',
                      borderLeft: '3px solid #141413',
                      padding: '12px 16px',
                      borderRadius: '0 10px 10px 0',
                      fontSize: 14,
                      color: '#3A3935',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <strong style={{ color: '#141413' }}>Cryptiva Bits Team replied:</strong>
                      <span style={{ fontSize: 12, color: '#72706B' }}>{rev.reply.date}</span>
                    </div>
                    {rev.reply.body}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Mobile Bottom Buy Bar */}
      <div className="cb-mobile-buy-bar">
        <div className="cb-mobile-buy-info">
          <div className="cb-mobile-buy-name">{selectedVariant.productName}</div>
          <div className="cb-mobile-buy-price">{formatPrice(selectedVariant.price)}</div>
        </div>
        <button
          type="button"
          className="cb-btn-primary cb-mobile-buy-btn"
          style={{ gap: 6 }}
          onClick={() => {
            addItem({
              id: `cryptiva-bits-${selectedVariant.id}`,
              name: selectedVariant.productName,
              variant: selectedVariant.label,
              price: selectedVariant.price,
              quantity: qty,
              image: selectedVariant.image,
            });
            setJustAdded(true);
            window.setTimeout(() => setJustAdded(false), 3500);
          }}
        >
          <ShoppingBag size={16} />
          <span>{t('Add to Cart', '加入購物車', 'Idagdag sa Cart')}</span>
        </button>
      </div>
    </div>
  );
};
