import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useModals } from '../context/ModalContext';
import { VOD_ITEMS } from '../data/vodData';
import {
  FeatureAiIcon,
  FeatureCameraIcon,
  FeatureCollabIcon,
  FeatureWifiIcon,
} from '../data/svgs';
import { ScrollReveal } from '../components/ScrollReveal';

const SLIDE_COUNT = 6;

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { setActiveVideo } = useModals();

  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [slidePaused, setSlidePaused] = useState(false);

  const [carouselStart, setCarouselStart] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 600 : false,
  );
  const visibleCount = 4;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 600);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (slidePaused) return;
    const timer = window.setInterval(() => {
      setSlideDir('next');
      setSlideIdx((prev) => (prev + 1) % SLIDE_COUNT);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [slidePaused]);

  const goSlide = (nextIdx: number, dir: 'next' | 'prev') => {
    setSlideDir(dir);
    setSlideIdx((nextIdx + SLIDE_COUNT) % SLIDE_COUNT);
  };

  const visibleVideos = isMobile
    ? VOD_ITEMS
    : Array.from({ length: visibleCount }, (_, offset) => {
        return VOD_ITEMS[(carouselStart + offset) % VOD_ITEMS.length];
      });

  const slideAnimClass = slideDir === 'next' ? 'cb-slide-anim-next' : 'cb-slide-anim-prev';

  return (
    <div>
      {/* 1. MINIMAL HERO SECTION */}
      <section className="cb-hero">
        <div className="cb-hero-inner">
          <div className="cb-hero-visual-row">
            <h1 className="cb-hero-title">
              Cryptiva
              <br />
              Bits
            </h1>
            <img
              src="/media/img/hero_device_cutout.webp"
              alt="Cryptiva Bits AI Scientific Calculator"
              className="cb-hero-calc-img"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <p className="cb-hero-sub">
            {t('Your Personal AI Companion', '你的個人 AI 夥伴')}
          </p>
          <p className="cb-hero-tagline">
            {t('Reimagine a Calculator.', '重新定義計算機。')}
          </p>

          <div
            className="cb-hero-ctas"
            style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}
          >
            <Link to="/product-page/ai-calculator-with-camera" className="cb-btn-primary">
              {t('Shop Now', '立即選購')}
            </Link>
            <Link to="/pricing-plans/list" className="cb-btn-secondary">
              {t('AI Plan', 'AI 方案', 'Planong AI')}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. DARK PLUM FEATURE STRIP */}
      <section className="cb-feature-strip" aria-label="Core Features">
        <div className="cb-feature-grid">
          <ScrollReveal delayMs={0}>
            <div className="cb-feature-card">
              <div className="cb-feature-icon">
                <FeatureAiIcon />
              </div>
              <h3>{t('Powerful AI', '強大 AI')}</h3>
              <p>GPT6.2, Gemini 4, Claude 5.2 {t('and more', '等多款模型')}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={70}>
            <div className="cb-feature-card">
              <div className="cb-feature-icon">
                <FeatureCameraIcon />
              </div>
              <h3>{t('AI Camera', 'AI 相機')}</h3>
              <p>{t('Click. Ask. Solved.', '一拍。提問。解答。')}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={140}>
            <div className="cb-feature-card">
              <div className="cb-feature-icon">
                <FeatureWifiIcon />
              </div>
              <h3>{t('Wi-Fi & 4G Built-in', '內建 Wi-Fi 與 4G')}</h3>
              <p>{t('Connect Anytime, Anywhere', '隨時隨地連接')}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={210}>
            <div className="cb-feature-card">
              <div className="cb-feature-icon">
                <FeatureCollabIcon />
              </div>
              <h3>{t('Seamless collaboration', '無縫協作')}</h3>
              <p>{t('Instant sync between Web & Calculator.', '網頁端與計算機即時同步。')}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. 6-SLIDE FULL-WIDTH SHOWCASE */}
      <section
        className="cb-slideshow"
        aria-label="Product showcase slideshow"
        onMouseEnter={() => setSlidePaused(true)}
        onMouseLeave={() => setSlidePaused(false)}
      >
        <button
          type="button"
          className="cb-slide-arrow prev"
          aria-label="Previous slide"
          onClick={() => goSlide(slideIdx - 1, 'prev')}
        >
          <ChevronLeft size={24} />
        </button>

        <button
          type="button"
          className="cb-slide-arrow next"
          aria-label="Next slide"
          onClick={() => goSlide(slideIdx + 1, 'next')}
        >
          <ChevronRight size={24} />
        </button>

        {slideIdx === 0 && (
          <div
            key="slide-1"
            className={`cb-slide ${slideAnimClass}`}
            style={{
              backgroundImage:
                "url('/media/img/3b88d4_3330b6d13004487080c907584262c291~mv2.jpg')",
            }}
          >
            <div
              style={{
                maxWidth: 1100,
                width: '100%',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
                gap: 'clamp(24px, 4vw, 44px)',
                alignItems: 'center',
              }}
            >
              <div>
                <h2
                  style={{
                    fontSize: 'clamp(36px, 4.4vw, 54px)',
                    fontWeight: 700,
                    lineHeight: 1.08,
                    color: '#141413',
                    margin: '0 0 22px',
                  }}
                >
                  {t('AI That Actually Gets You.', '真正懂你的 AI。')}
                </h2>
                <p
                  style={{
                    fontSize: 20,
                    lineHeight: 1.55,
                    color: '#141413',
                    margin: '0 0 18px',
                    fontWeight: 500,
                  }}
                >
                  {t(
                    "This isn't some gimmicky chatbot. We're talking about real AI performances: GPT6.2 Astra, Gemini 4 Neon, Claude Fable 5.2",
                    '這不只是噱頭聊天機器人。它擁有真正的旗艦 AI 實力：GPT6.2 Astra、Gemini 4 Neon、Claude Fable 5.2',
                  )}
                </p>
                <p
                  style={{
                    fontSize: 17,
                    lineHeight: 1.6,
                    color: '#3A3935',
                    margin: '0 0 28px',
                  }}
                >
                  {t(
                    'Ask in 50+ languages with symbols, get LaTeX-supported explanations. Personalize your AI with Custom Prompts, with the built-in AI system ready to use.',
                    '支援 50+ 種語言與數學符號提問，並提供 LaTeX 排版解析。可透過自訂提示詞個人化設定，開機即用。',
                  )}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <img
                    src="/media/img/3b88d4_96177aac3c164595a729178c925e3aa3~mv2.png"
                    alt="Gemini"
                    style={{ width: 42, height: 42, objectFit: 'contain' }}
                  />
                  <div style={{ position: 'relative', width: 42, height: 42 }}>
                    <img
                      src="/media/img/3b88d4_f495637a8421435883c3f4cc2ace8865~mv2.png"
                      alt="GPT"
                      style={{ width: 42, height: 42, objectFit: 'contain' }}
                    />
                  </div>
                  <img
                    src="/media/img/3b88d4_0d45c34acff94e92a78fe0f6f18bd91f~mv2.png"
                    alt="Claude"
                    style={{ width: 42, height: 42, objectFit: 'contain' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <img
                  src="/media/img/slide1_device.webp"
                  alt="Cryptiva Bits AI Screen"
                  style={{
                    maxHeight: 540,
                    width: 'auto',
                    maxWidth: '100%',
                    filter: 'drop-shadow(0 24px 36px rgba(20, 20, 19, 0.22))',
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {slideIdx === 1 && (
          <div
            key="slide-2"
            className={`cb-slide ${slideAnimClass}`}
            style={{
              backgroundImage:
                "url('/media/img/11062b_4af608dbc6b74d13af906e4ea7373566~mv2.jpg')",
            }}
          >
            <div
              style={{
                maxWidth: 1120,
                width: '100%',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
                gap: 'clamp(24px, 4vw, 44px)',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.88)',
                  backdropFilter: 'blur(10px)',
                  padding: 'clamp(22px, 4vw, 38px) clamp(18px, 3.5vw, 34px)',
                  borderRadius: 4,
                  boxShadow: '0 14px 36px rgba(20, 20, 19, 0.1)',
                }}
              >
                <h2
                  style={{
                    fontSize: 'clamp(32px, 4vw, 48px)',
                    fontWeight: 700,
                    lineHeight: 1.12,
                    color: '#141413',
                    margin: '0 0 24px',
                  }}
                >
                  {t('AI Calculator that Sees What You See.', '看見你所見的 AI 計算機。')}
                </h2>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                    fontSize: 18,
                    lineHeight: 1.55,
                    color: '#141413',
                  }}
                >
                  <li>
                    {t(
                      'Capture questions clearly with the 4K camera and autofocus',
                      '透過 4K 自動對焦相機清晰拍攝題目',
                    )}
                  </li>
                  <li>
                    {t(
                      'Preview your photo before sending with Photo & Live Preview',
                      '支援拍攝預覽與即時取景，傳送前先確認範圍',
                    )}
                  </li>
                </ul>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 20,
                  flexWrap: 'wrap',
                }}
              >
                <img
                  src="/media/img/slide2_front.webp"
                  alt="Cryptiva Bits 4K Camera Preview"
                  style={{
                    maxHeight: 480,
                    width: 'auto',
                    filter: 'drop-shadow(0 20px 30px rgba(0, 0, 0, 0.22))',
                  }}
                />
                <img
                  src="/media/img/slide2_back.webp"
                  alt="Cryptiva Bits Rear Camera Sensor"
                  style={{
                    maxHeight: 450,
                    width: 'auto',
                    filter: 'drop-shadow(0 20px 30px rgba(0, 0, 0, 0.22))',
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {slideIdx === 2 && (
          <div
            key="slide-3"
            className={`cb-slide ${slideAnimClass}`}
            style={{
              backgroundImage:
                "url('/media/img/11062b_4220645d2a734b059c89cfde4b1bc136~mv2.jpg')",
            }}
          >
            <div style={{ maxWidth: 1120, width: '100%', textAlign: 'center' }}>
              <h2
                style={{
                  fontSize: 'clamp(32px, 4vw, 48px)',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  textShadow: '0 2px 16px rgba(20, 12, 30, 0.55)',
                  margin: '0 0 10px',
                }}
              >
                {t('Chatroom Keeps Everyone Connected.', '聊天室讓大家即時連線。')}
              </h2>
              <p
                style={{
                  fontSize: 19,
                  color: 'rgba(255,255,255,0.95)',
                  textShadow: '0 2px 10px rgba(20, 12, 30, 0.45)',
                  margin: '0 0 32px',
                }}
              >
                {t(
                  'Instant sharing photos, questions, ideas across devices.',
                  '跨裝置即時分享照片、題目與想法。',
                )}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  gap: 24,
                  flexWrap: 'wrap',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: 'min(520px, 92vw)',
                    borderRadius: 4,
                    overflow: 'hidden',
                    boxShadow: '0 22px 44px rgba(0,0,0,0.34)',
                  }}
                >
                  <img
                    src="/media/img/74a8a2_f9617a1bfb8d4568b0850bee52e84b2d~mv2.jpg"
                    alt="Cryptiva Bits+ Web Chatroom"
                    style={{ width: '100%', height: 'auto' }}
                  />
                  {/* Replace the purple bar header string cleanly in DOM just like original Wix */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '2.2%',
                      left: '14%',
                      background: '#6D3BB3',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: 'clamp(13px, 1.5vw, 18px)',
                      padding: '4px 12px',
                      borderRadius: 6,
                    }}
                  >
                    Cryptiva Bits+ Chatroom
                  </div>
                </div>

                <img
                  src="/media/img/slide3_chatroom_phone.webp"
                  alt="Mobile Chatroom View"
                  style={{
                    maxHeight: 370,
                    width: 'auto',
                    filter: 'drop-shadow(0 18px 28px rgba(0,0,0,0.35))',
                  }}
                />
                <img
                  src="/media/img/slide3_chatroom_calc.webp"
                  alt="Calculator Chatroom Screen"
                  style={{
                    maxHeight: 370,
                    width: 'auto',
                    filter: 'drop-shadow(0 18px 28px rgba(0,0,0,0.35))',
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {slideIdx === 3 && (
          <div
            key="slide-4"
            className={`cb-slide ${slideAnimClass}`}
            style={{
              backgroundImage:
                "url('/media/img/11062b_a83af8a209fd40cd900a2a27aa9a3d0f~mv2.jpg')",
            }}
          >
            <div style={{ maxWidth: 1120, width: '100%' }}>
              <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <h2
                  style={{
                    fontSize: 'clamp(32px, 4vw, 48px)',
                    fontWeight: 700,
                    color: '#141413',
                    margin: '0 0 10px',
                  }}
                >
                  {t('Study Files, Always Within Reach.', '學習檔案，隨時觸手可及。')}
                </h2>
                <p style={{ fontSize: 19, color: '#3A3935', margin: 0 }}>
                  {t(
                    'Keep notes, formulas, and references on Cryptiva Bits.',
                    '將筆記、公式與參考資料保存在 Cryptiva Bits。',
                  )}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 28,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ maxWidth: 520, width: '100%' }}>
                  <img
                    src="/media/img/slide4_file_panel.png"
                    alt="Cryptiva Bits Study Files Panel"
                    style={{
                      width: '100%',
                      borderRadius: 4,
                      boxShadow: '0 16px 36px rgba(20, 20, 19, 0.16)',
                      marginBottom: 16,
                    }}
                  />
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <span
                      style={{
                        background: '#141413',
                        color: '#FFFFFF',
                        padding: '8px 14px',
                        borderRadius: 999,
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    >
                      {t('Online Files · LaTeX-supported file viewing', '線上檔案 · 支援 LaTeX 格式瀏覽')}
                    </span>
                    <span
                      style={{
                        background: '#FFFFFF',
                        color: '#141413',
                        border: '1px solid #C6C2B8',
                        padding: '8px 14px',
                        borderRadius: 999,
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    >
                      {t('Offline Files · Fast on-device storage', '離線檔案 · 機內快速讀取')}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <img
                    src="/media/img/slide4_file_back.webp"
                    alt="File viewer on calculator"
                    style={{
                      maxHeight: 420,
                      maxWidth: '46%',
                      width: 'auto',
                      filter: 'drop-shadow(0 18px 28px rgba(0,0,0,0.22))',
                    }}
                  />
                  <img
                    src="/media/img/slide4_file_front.webp"
                    alt="Offline formula list"
                    style={{
                      maxHeight: 440,
                      maxWidth: '46%',
                      width: 'auto',
                      filter: 'drop-shadow(0 18px 28px rgba(0,0,0,0.22))',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {slideIdx === 4 && (
          <div
            key="slide-5"
            className={`cb-slide ${slideAnimClass}`}
            style={{
              backgroundImage:
                "url('/media/img/11062b_35882d0dcdde4c8f9a0d9a4a38e18fb5~mv2.jpg')",
            }}
          >
            <div style={{ maxWidth: 1120, width: '100%', textAlign: 'center' }}>
              <h2
                style={{
                  fontSize: 'clamp(32px, 4vw, 48px)',
                  fontWeight: 700,
                  color: '#141413',
                  margin: '0 0 28px',
                }}
              >
                {t('Privacy Protection', '隱私安全防護')}
              </h2>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
                  gap: 24,
                  alignItems: 'start',
                }}
              >
                <div
                  style={{
                    background: 'rgba(255,255,255,0.92)',
                    borderRadius: 4,
                    padding: 18,
                    boxShadow: '0 10px 28px rgba(20,20,19,0.1)',
                  }}
                >
                  <p style={{ fontWeight: 700, fontSize: 18, margin: '0 0 12px', color: '#141413' }}>
                    {t('Password-lock your AI mode', '為您的 AI 模式設定密碼鎖定')}
                  </p>
                  <video
                    src="/media/video/slide5_enter_ai.mp4"
                    poster="/media/img/74a8a2_dc0ee22a5c9f4d548952cd699bc1be29f000.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: '100%', borderRadius: 10 }}
                  />
                </div>

                <div
                  style={{
                    background: 'rgba(255,255,255,0.92)',
                    borderRadius: 4,
                    padding: 18,
                    boxShadow: '0 10px 28px rgba(20,20,19,0.1)',
                  }}
                >
                  <p style={{ fontWeight: 700, fontSize: 18, margin: '0 0 12px', color: '#141413' }}>
                    {t('One tap to switch back', '一鍵迅速切換回傳統模式')}
                  </p>
                  <video
                    src="/media/video/slide5_exit_ai.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: '100%', borderRadius: 10 }}
                  />
                </div>

                <div
                  style={{
                    background: 'rgba(255,255,255,0.92)',
                    borderRadius: 4,
                    padding: 18,
                    boxShadow: '0 10px 28px rgba(20,20,19,0.1)',
                  }}
                >
                  <p style={{ fontWeight: 700, fontSize: 18, margin: '0 0 12px', color: '#141413' }}>
                    {t('Instant Calculator Mode', '瞬時切換標準計算模式')}
                  </p>
                  <video
                    src="/media/video/slide5_switch_mode.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ width: '100%', borderRadius: 10 }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {slideIdx === 5 && (
          <div
            key="slide-6"
            className={`cb-slide ${slideAnimClass}`}
            style={{
              backgroundImage:
                "url('/media/img/74a8a2_0818be57e2574a6a9b368108444bece8~mv2.jpg')",
            }}
          >
            <div
              style={{
                maxWidth: 780,
                width: '100%',
                textAlign: 'center',
                background: 'rgba(20, 20, 19, 0.56)',
                backdropFilter: 'blur(8px)',
                borderRadius: 22,
                padding: '48px 36px',
                color: '#FFFFFF',
              }}
            >
              <h2
                style={{
                  fontSize: 'clamp(36px, 4.5vw, 56px)',
                  fontWeight: 700,
                  margin: '0 0 18px',
                }}
              >
                {t('The Classic Feel You Love.', '你最熟悉的經典手感。')}
              </h2>
              <p style={{ fontSize: 22, fontWeight: 600, margin: '0 0 10px' }}>
                {t('All 240 functions of the legendary 82 MS', '完整保留經典 82 MS 全部 240 項函數運算')}
              </p>
              <p style={{ fontSize: 18, opacity: 0.92, margin: '0 0 12px' }}>
                {t(
                  'The pixel display, Real clicky buttons, Satisfying slide cover',
                  '熟悉點陣螢幕、清脆實體按鍵與滑蓋手感',
                )}
              </p>
              <p style={{ fontSize: 20, fontWeight: 700, color: '#D9481E', margin: 0 }}>
                {t('We kept everything that mattered', '重要的一切，我們全數保留')}
              </p>
            </div>
          </div>
        )}

        {/* Dots */}
        <div className="cb-slide-dots">
          {Array.from({ length: SLIDE_COUNT }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              className={`cb-slide-dot${slideIdx === i ? ' active' : ''}${
                slideIdx === 2 || slideIdx === 5 ? ' light-dot' : ''
              }`}
              onClick={() => goSlide(i, i >= slideIdx ? 'next' : 'prev')}
            />
          ))}
        </div>
      </section>

      {/* 4. WHY CHOOSE CRYPTIVA BITS */}
      <section className="cb-why-section">
        <div className="cb-why-inner">
          <ScrollReveal>
            <h2 className="cb-why-heading">
              {t('Why Choose Cryptiva Bits', '為什麼選擇 Cryptiva Bits')}
            </h2>
          </ScrollReveal>

          <div className="cb-stats-grid">
            <ScrollReveal delayMs={0}>
              <div className="cb-stat-card">
                <p className="cb-stat-number">45+</p>
                <p className="cb-stat-desc">
                  <strong>{t('Firmware updates', '次韌體更新')}</strong>
                  <br />
                  {t('Continuously adding new features', '持續增添嶄新功能')}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={80}>
              <div className="cb-stat-card">
                <p className="cb-stat-number">1,022,000+</p>
                <p className="cb-stat-desc">
                  <strong>{t('AI Chats', '次 AI 對話')}</strong>
                  <br />
                  {t('Questions answered by our AI', '由我們的 AI 協助解答的問題')}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={160}>
              <div className="cb-stat-card">
                <p className="cb-stat-number">3,800+</p>
                <p className="cb-stat-desc">
                  <strong>{t('Happy Customers', '位滿意用戶')}</strong>
                  <br />
                  {t('Trusted worldwide by our customers', '深受全球用戶信賴')}
                </p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delayMs={120}>
            <div className="cb-wide-card">
              <h3>{t('Familiar Outside. Smarter Inside.', '熟悉的外表，更智慧的內在。')}</h3>
              <p>
                {t(
                  'A classic scientific calculator exterior housing 4K vision, multiple frontier AI models, LaTeX display, real-time Chatroom, and cloud study files.',
                  '經典科學計算機外觀內藏 4K 鏡頭、多款旗艦 AI 模型、LaTeX 排版顯示、即時聊天室與雲端學習檔案系統。',
                  'Klasikong hitsura ng scientific calculator na may 4K camera, maraming AI model, LaTeX display, real-time Chatroom, at cloud study files.',
                )}
              </p>
            </div>
            <div className="cb-data-date">
              {lang === 'zh'
                ? '數據更新：2026 年 12 月'
                : lang === 'fil'
                  ? 'Na-update ang data: Dis 2026'
                  : 'Data updated: Dec 2026'}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. SEE CRYPTIVA BITS IN ACTION (13 VIDEOS CAROUSEL) */}
      <section className="cb-videos-section">
        <div className="cb-videos-inner">
          <ScrollReveal>
            <h2 className="cb-videos-heading">
              {t('See Cryptiva Bits in Action', '實際觀看 Cryptiva Bits 運作')}
            </h2>
          </ScrollReveal>

          <div className="cb-carousel-stage">
            <button
              type="button"
              className="cb-carousel-nav-btn prev"
              aria-label="Previous videos"
              onClick={() =>
                setCarouselStart((prev) => (prev - 1 + VOD_ITEMS.length) % VOD_ITEMS.length)
              }
            >
              <ChevronLeft size={22} />
            </button>

            <div className="cb-carousel-grid">
              {visibleVideos.map((vid) => (
                <button
                  key={vid.itemId}
                  type="button"
                  className="cb-video-card"
                  onClick={() => setActiveVideo(vid)}
                >
                  <div className="cb-video-thumb">
                    <img src={vid.thumbSrc} alt={vid.title} loading="lazy" decoding="async" />
                    <div className="cb-video-play-overlay">
                      <span className="cb-play-circle">
                        <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
                      </span>
                    </div>
                    <span className="cb-video-duration">{vid.durationStr}</span>
                  </div>
                  <div className="cb-video-title">
                    {lang === 'zh' && vid.zhTitle ? vid.zhTitle : vid.title}
                  </div>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="cb-carousel-nav-btn next"
              aria-label="Next videos"
              onClick={() => setCarouselStart((prev) => (prev + 1) % VOD_ITEMS.length)}
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </section>

      {/* 6. MINIMAL SPECIAL OFFER CARD */}
      <section className="cb-offer-section">
        <ScrollReveal>
          <div className="cb-offer-content">
            <h2 className="cb-offer-title">{t('Special Offer Now', '限時特別優惠')}</h2>
            <p className="cb-offer-sub">
              {t(
                'Buy a Cryptiva Bits+ and get a Free 365-Day AI Plan',
                '購買 Cryptiva Bits+ 立即免費獲得 365 天 AI 方案',
                'Bumili ng Cryptiva Bits+ at makakuha ng Libreng 365-Araw na Planong AI',
              )}
            </p>
            <p className="cb-offer-note">
              {t(
                'Just enter your device ID in the backend panel to claim. Plan starts immediately after purchase.',
                '只需在後台控制面板輸入裝置 ID 即可領取。方案將於購買後立即啟用。',
              )}
            </p>
            <Link to="/product-page/ai-calculator-with-camera" className="cb-btn-primary cb-offer-cta">
              {t('Shop Now', '立即購買')}
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
