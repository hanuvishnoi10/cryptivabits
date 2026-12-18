import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight, Maximize2, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useModals } from '../context/ModalContext';

const GALLERY_IMAGES = [
  {
    src: '/media/img/74a8a2_f913466bf7bf4710b94ab049e1f027f2~mv2.jpg',
    alt: 'Cryptiva Bits+ Scientific Calculator with 4K Camera',
  },
  {
    src: '/media/brand/plus-2-ai-features.png',
    alt: 'Cryptiva Bits+ AI Features',
  },
  {
    src: '/media/brand/plus-3-camera.png',
    alt: 'Cryptiva Bits+ 4K Camera',
  },
  {
    src: '/media/brand/plus-4-other-features.png',
    alt: 'Cryptiva Bits+ Other Features',
  },
  {
    src: '/media/brand/plus-5-tech-specs.png',
    alt: 'Cryptiva Bits+ Tech Specs',
  },
  {
    src: '/media/img/74a8a2_8dfc25d2855640d99cec180a3309164b~mv2.png',
    alt: 'Cryptiva Bits+ AI Pricing Options',
  },
  {
    src: '/media/brand/plus-7-comparison.png',
    alt: 'Cryptiva Bits vs. Cryptiva Bits+',
  },
];

interface Variant {
  id: string;
  label: string;
  zhLabel: string;
  price: number;
}

const VARIANTS: Variant[] = [
  {
    id: 'wifi',
    label: 'WiFi (Built-in Battery)',
    zhLabel: 'WiFi 版 (內建電池)',
    price: 249.99,
  },
  {
    id: 'wifi-4g',
    label: 'WiFi+4G (IoT SIM Card Required)',
    zhLabel: 'WiFi+4G 版 (需自備物聯網 SIM 卡)',
    price: 319.99,
  },
];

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
    body: 'Super responsive team on Discord when I have questions or requests. The product itself exceeded my expectations. It works amazingly. Keep up the great work!',
    reply: {
      date: 'Feb 02, 2026',
      body: 'Thanks so much for your wonderful feedback! We’re always here on Discord to assist you, and we’re really glad you’re happy with how the product works. Thank you for the support!',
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
  const { setEnlargeImage, setNotifyProduct } = useModals();

  const [imgIdx, setImgIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<Variant>(VARIANTS[0]);
  const [qty, setQty] = useState(1);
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
            Looks like a standard KK-82MS-D, but hides a quad-core CPU, 4K autofocus camera, Wi-Fi 6 / 4G LTE, and frontier AI integration inside.
          </p>
          <p>
            <Link to="/importantnotice" style={{ color: '#281A39', textDecoration: 'underline', fontWeight: 600 }}>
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
    <div className="cb-subpage" style={{ background: '#F6F6F6' }}>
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
            color: '#5C5168',
          }}
        >
          <div>
            <Link to="/" style={{ textDecoration: 'underline' }}>
              {t('Home', '首頁')}
            </Link>{' '}
            / <span style={{ color: '#281A39', fontWeight: 600 }}>Cryptiva Bits+</span>
          </div>
          <Link
            to="/product-page/cryptiva-bits-legacy-product"
            style={{ color: '#5C5168', textDecoration: 'underline', fontSize: 14 }}
          >
            {t('Looking for Cryptiva Bits (Legacy Product)?', '尋找 Cryptiva Bits (舊款型號)？')}
          </Link>
        </div>

        {/* Main 2-column Product Showcase */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 48,
            alignItems: 'start',
          }}
        >
          {/* Left Column: Interactive Gallery + Long Description */}
          <div>
            <div
              style={{
                position: 'relative',
                background: '#FFFFFF',
                borderRadius: 16,
                overflow: 'hidden',
                boxShadow: '0 8px 26px rgba(40, 26, 57, 0.08)',
                border: '1px solid rgba(40, 26, 57, 0.06)',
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
                  color: '#281A39',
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
                    border: i === imgIdx ? '2px solid #281A39' : '1px solid #D5D2DA',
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

            {/* Product Feature Copy below Gallery */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 16,
                padding: '28px 30px',
                marginTop: 22,
                boxShadow: '0 4px 16px rgba(40,26,57,0.05)',
                color: '#281A39',
                lineHeight: 1.68,
              }}
            >
              <p style={{ fontWeight: 700, fontSize: 17, margin: '0 0 8px' }}>
                ✨ Purchase Cryptiva Bits+ now &amp; Get a Free 30-Day AI Plan ($20 value)!
              </p>
              <p style={{ margin: '0 0 18px', fontSize: 14, color: '#5C5168' }}>
                Just enter your device ID on the backend panel to claim your plan after purchase! (Note: the AI Plan period begins upon purchase.)
              </p>

              <p style={{ fontWeight: 700, fontSize: 16, margin: '0 0 10px' }}>
                🚀 Key Features:
              </p>
              <ul style={{ paddingLeft: 20, margin: '0 0 20px', fontSize: 15, color: '#463A55' }}>
                <li>Real calculator hardware supporting full scientific functions</li>
                <li>AI Assistant built-in (GPT6.2 Astra, Gemini 4 Neon, Claude Fable 5.2 &amp; more)</li>
                <li>Online Search, Custom Prompts, Upload PDF files to AI &amp; Custom AI API integration</li>
                <li>Web-to-Calculator Chatroom &amp; Cloud File Viewer with LaTeX equation support</li>
                <li>4K Autofocus Rear Camera + Live Camera Preview &amp; Image Preview</li>
                <li>Dual-band Wi-Fi 6 (2.4 / 5 GHz) &amp; Optional 4G LTE CAT-1</li>
              </ul>

              <p style={{ fontWeight: 700, fontSize: 15, margin: '0 0 6px' }}>📦 What’s Included:</p>
              <p style={{ margin: '0 0 14px', fontSize: 15, color: '#463A55' }}>
                1x Cryptiva Bits+ Calculator · 1x Charging Cable · Quick Start Access to User Manual
              </p>

              <p style={{ fontWeight: 700, fontSize: 15, margin: '0 0 6px' }}>📱 4G Version SIM Guide:</p>
              <p style={{ margin: 0, fontSize: 15, color: '#463A55' }}>
                For the WiFi+4G model, an IoT nano SIM card is required (not included).{' '}
                <Link
                  to="/s/f/why-can-t-my-7-cal"
                  style={{ color: '#281A39', fontWeight: 700, textDecoration: 'underline' }}
                >
                  Read our 4G SIM Setup Guide →
                </Link>
              </p>
            </div>
          </div>

          {/* Right Column: Buy Box + Accordions */}
          <div>
            <h1 style={{ fontSize: 36, fontWeight: 700, margin: '0 0 8px', color: '#281A39' }}>
              Cryptiva Bits+
            </h1>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#281A39', marginBottom: 14 }}>
              ${selectedVariant.price.toFixed(2)}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <div style={{ display: 'flex', color: '#E8A317' }}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={17} fill="currentColor" />
                ))}
              </div>
              <a href="#reviews" style={{ fontSize: 14, fontWeight: 600, color: '#5C5168', textDecoration: 'underline' }}>
                5.0 | 126 reviews
              </a>
            </div>

            <Link
              to="/s/f/why-can-t-my-7-cal"
              style={{
                display: 'block',
                padding: '10px 14px',
                background: '#ECE8F1',
                borderRadius: 10,
                fontSize: 13.5,
                fontWeight: 600,
                color: '#281A39',
                marginBottom: 20,
              }}
            >
              📶 WiFi+4G Model: Check supported IoT SIM requirements &amp; setup steps →
            </Link>

            {/* Variant Picker */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10, color: '#281A39' }}>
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
                        borderRadius: 10,
                        border: active ? '2px solid #281A39' : '1px solid #C3BFC7',
                        background: active ? '#F3EFF8' : '#FFFFFF',
                        cursor: 'pointer',
                        fontWeight: active ? 700 : 500,
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <input
                          type="radio"
                          name="variant"
                          checked={active}
                          onChange={() => setSelectedVariant(v)}
                          style={{ accentColor: '#281A39' }}
                        />
                        {t(v.label, v.zhLabel)}
                      </span>
                      <span>${v.price.toFixed(2)}</span>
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
                  border: '1px solid #C3BFC7',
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

            {/* Out of Stock + Notify button */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
              <button
                type="button"
                disabled
                className="cb-btn-primary"
                style={{ width: '100%', opacity: 0.55 }}
              >
                {t('Out of Stock', '暫時缺貨')}
              </button>
              <button
                type="button"
                className="cb-btn-secondary"
                style={{ width: '100%' }}
                onClick={() =>
                  setNotifyProduct({ title: 'Cryptiva Bits+', variant: selectedVariant.label })
                }
              >
                {t('Notify When Available', '貨到通知我')}
              </button>
            </div>

            {/* 7 Accordions */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 14,
                border: '1px solid rgba(40, 26, 57, 0.08)',
                overflow: 'hidden',
              }}
            >
              {accordions.map((acc, i) => {
                const isOpen = openAcc === i;
                return (
                  <div
                    key={acc.title}
                    style={{
                      borderBottom: i < accordions.length - 1 ? '1px solid #EAE6EE' : 'none',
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
                        color: '#281A39',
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
                      <div style={{ padding: '0 20px 18px', fontSize: 14.5, lineHeight: 1.65, color: '#463A55' }}>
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
            marginTop: 68,
            background: '#FFFFFF',
            borderRadius: 18,
            padding: '40px 36px',
            boxShadow: '0 4px 18px rgba(40, 26, 57, 0.06)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 18,
              borderBottom: '1px solid #EAE6EE',
              paddingBottom: 24,
              marginBottom: 26,
            }}
          >
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 700, margin: '0 0 8px', color: '#281A39' }}>
                {t('Reviews', '用戶評價')}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 32, fontWeight: 700 }}>5.0</span>
                <div style={{ display: 'flex', color: '#E8A317' }}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                <span style={{ fontSize: 14, color: '#5C5168' }}>Based on 126 reviews</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <select
                value={filterRating}
                onChange={(e) => setFilterRating(e.target.value)}
                aria-label="Filter by rating"
                style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #C3BFC7', fontSize: 14 }}
              >
                <option value="all">Filter by Rating: All</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort reviews"
                style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #C3BFC7', fontSize: 14 }}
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
                background: '#F8F6FB',
                padding: 20,
                borderRadius: 12,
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
                style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #C3BFC7' }}
              />
              <textarea
                required
                rows={3}
                placeholder="Share your experience with Cryptiva Bits+..."
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                style={{ padding: 12, borderRadius: 8, border: '1px solid #C3BFC7' }}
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
                  borderBottom: '1px solid #F0EDF4',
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
                  <span style={{ fontSize: 13, color: '#8F8898' }}>{rev.date}</span>
                </div>

                <div style={{ display: 'flex', color: '#E8A317', margin: '6px 0 8px' }}>
                  {Array.from({ length: rev.rating }, (_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>

                {rev.title && (
                  <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 15 }}>{rev.title}</div>
                )}
                <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.6, color: '#463A55' }}>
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
                      background: '#F6F4F9',
                      borderLeft: '3px solid #281A39',
                      padding: '12px 16px',
                      borderRadius: '0 10px 10px 0',
                      fontSize: 14,
                      color: '#463A55',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <strong style={{ color: '#281A39' }}>Cryptiva Bits Team replied:</strong>
                      <span style={{ fontSize: 12, color: '#8F8898' }}>{rev.reply.date}</span>
                    </div>
                    {rev.reply.body}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
