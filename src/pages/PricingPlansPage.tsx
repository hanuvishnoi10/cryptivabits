import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';

interface Plan {
  id: string;
  name: string;
  zhName: string;
  filName: string;
  priceUsd: number;
  featured?: boolean;
  badge?: string;
  zhBadge?: string;
  filBadge?: string;
  subtitle: string;
  zhSubtitle: string;
  filSubtitle: string;
  features: Array<{ en: string; zh: string; fil: string }>;
  note: { en: string; zh: string; fil: string };
}

const PLANS: Plan[] = [
  {
    id: 'plan-365d',
    name: '365-Day AI Plan',
    zhName: '365 天 AI 方案',
    filName: '365-Araw na Planong AI',
    priceUsd: 20,
    featured: true,
    badge: 'Most Popular',
    zhBadge: '最受歡迎',
    filBadge: 'Pinakasikat',
    subtitle: '2,000 AI Credits valid for 365 days',
    zhSubtitle: '包含 2,000 AI 點數，效期 365 天',
    filSubtitle: '2,000 AI Credits na valid sa loob ng 365 araw',
    features: [
      {
        en: '2,000 AI Credits included for 365 days',
        zh: '包含 2,000 AI 點數（365 天內有效）',
        fil: 'May kasamang 2,000 AI Credits para sa 365 araw',
      },
      {
        en: 'Access to all platform AI models + Free model',
        zh: '可使用全平台 AI 模型與免費基礎模型',
        fil: 'Access sa lahat ng AI model sa platform + Libreng model',
      },
      {
        en: 'Text query ≈ 1–1 credits · Image query ≈ 1–2 credits',
        zh: '文字提問 ≈ 1–1 點 · 圖片提問 ≈ 1–2 點',
        fil: 'Text query ≈ 1–1 credits · Image query ≈ 1–2 credits',
      },
      {
        en: 'Instant activation via Device ID in Backend Panel',
        zh: '於後台控制面板輸入裝置 ID 即可啟用',
        fil: 'Agarang activation gamit ang Device ID sa Backend Panel',
      },
    ],
    note: {
      en: 'Includes GPT6.2 Astra, Gemini 4 Neon, Claude Fable 5.2 & more',
      zh: '支援 GPT6.2 Astra、Gemini 4 Neon、Claude Fable 5.2 等模型',
      fil: 'Kasama ang GPT6.2 Astra, Gemini 4 Neon, Claude Fable 5.2 at iba pa',
    },
  },
  {
    id: 'plan-500c',
    name: '500 AI Credits',
    zhName: '500 AI 點數',
    filName: '500 AI Credits',
    priceUsd: 5,
    subtitle: 'Valid for 365 days · Top-up pack',
    zhSubtitle: '365 天有效 · 點數補充包',
    filSubtitle: 'Valid nang 365 araw · Top-up pack',
    features: [
      {
        en: '500 AI Credits valid for 365 days',
        zh: '500 AI 點數，365 天內有效',
        fil: '500 AI Credits na valid nang 365 araw',
      },
      {
        en: 'Access to all platform AI models',
        zh: '可使用平台所有 AI 模型',
        fil: 'Access sa lahat ng AI model sa platform',
      },
      {
        en: 'Ideal for occasional queries or topping up a 365-Day Plan',
        zh: '適合日常查詢或為 365 天方案補充點數',
        fil: 'Tamang-tama sa paminsan-minsang tanong o pang-top-up sa 365-Araw na Plano',
      },
      {
        en: 'Never expires within 1 full year of purchase',
        zh: '購買日起一整年內不會過期',
        fil: 'Hindi nag-e-expire sa loob ng 1 buong taon mula pagbili',
      },
    ],
    note: {
      en: 'Text query ≈ 1–1 credits · Image query ≈ 1–2 credits',
      zh: '文字提問 ≈ 1–1 點 · 圖片提問 ≈ 1–2 點',
      fil: 'Text query ≈ 1–1 credits · Image query ≈ 1–2 credits',
    },
  },
  {
    id: 'plan-2200c',
    name: '2,200 AI Credits',
    zhName: '2,200 AI 點數',
    filName: '2,200 AI Credits',
    priceUsd: 25,
    subtitle: 'Valid for 365 days · Flex pack',
    zhSubtitle: '365 天有效 · 長效超值包',
    filSubtitle: 'Valid nang 365 araw · Flex pack',
    features: [
      {
        en: '2,200 AI Credits valid for 365 days',
        zh: '2,200 AI 點數，365 天內有效',
        fil: '2,200 AI Credits na valid nang 365 araw',
      },
      {
        en: 'Access to all platform AI models',
        zh: '可使用平台所有 AI 模型',
        fil: 'Access sa lahat ng AI model sa platform',
      },
      {
        en: 'Text query ≈ 1–1 credits · Image query ≈ 1–2 credits',
        zh: '文字提問 ≈ 1–1 點 · 圖片提問 ≈ 1–2 點',
        fil: 'Text query ≈ 1–1 credits · Image query ≈ 1–2 credits',
      },
      {
        en: 'Flexible long-term credit balance that stacks cleanly',
        zh: '可與現有方案點數疊加，全年無憂使用',
        fil: 'Flexible na pangmatagalang balanse na pwedeng i-stack',
      },
    ],
    note: {
      en: 'Or bring your own API key at zero platform credit cost',
      zh: '亦可使用您自己的 API 金鑰',
      fil: 'O gamitin ang sarili mong API key nang walang bayad sa platform credit',
    },
  },
];

export const PricingPlansPage: React.FC = () => {
  const { addItem } = useCart();
  const { currency, formatPrice } = useCurrency();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSelectPlan = (plan: Plan) => {
    addItem({
      id: 'cryptiva-bits-plus',
      name: 'Cryptiva Bits+',
      variant: 'WiFi (Built-in Battery)',
      price: 60,
      quantity: 1,
      image: '/media/img/74a8a2_f913466bf7bf4710b94ab049e1f027f2~mv2.jpg',
    });
    navigate(`/product-page/ai-calculator-with-camera?addedPlan=${encodeURIComponent(plan.name)}`);
  };

  return (
    <div className="cb-subpage">
      <div className="cb-subpage-inner" style={{ maxWidth: 1060 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h1 style={{ fontSize: 'clamp(30px, 4.5vw, 48px)', fontWeight: 700, margin: '0 0 12px' }}>
            {t('Choose your plan', '選擇適合您的 AI 方案', 'Piliin ang iyong plano')}
          </h1>
          <p style={{ fontSize: 16.5, color: '#575550', margin: 0 }}>
            {t(
              'Flexible AI access for Cryptiva Bits & Cryptiva Bits+ devices.',
              '專為 Cryptiva Bits 與 Cryptiva Bits+ 打造的彈性 AI 點數方案。',
              'Madaling gamitin na AI plan para sa mga device na Cryptiva Bits at Cryptiva Bits+.',
            )}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(270px, 100%), 1fr))',
            gap: 24,
            alignItems: 'stretch',
          }}
        >
          {PLANS.map((plan) => {
            const dark = Boolean(plan.featured);
            return (
              <div
                key={plan.id}
                style={{
                  background: dark ? '#141413' : '#FFFFFF',
                  color: dark ? '#FFFFFF' : '#141413',
                  borderRadius: 4,
                  padding: '32px 26px',
                  boxShadow: dark
                    ? '0 18px 42px rgba(20, 20, 19, 0.25)'
                    : '0 6px 24px rgba(20, 20, 19, 0.07)',
                  border: dark ? '2px solid #141413' : '1px solid #D8D5CD',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  {plan.badge && (
                    <span
                      style={{
                        display: 'inline-block',
                        background: '#D9481E',
                        color: '#141413',
                        fontSize: 12,
                        fontWeight: 700,
                        padding: '4px 12px',
                        borderRadius: 999,
                        marginBottom: 12,
                      }}
                    >
                      {t(plan.badge, plan.zhBadge || plan.badge, plan.filBadge || plan.badge)}
                    </span>
                  )}
                  <h2 style={{ fontSize: 25, fontWeight: 700, margin: '0 0 8px' }}>
                    {t(plan.name, plan.zhName, plan.filName)}
                  </h2>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 8 }}>
                    <span style={{ fontSize: 42, fontWeight: 700 }}>
                      {formatPrice(plan.priceUsd, { compactWhole: true })}
                    </span>
                    <span style={{ fontSize: 14, opacity: 0.78 }}>{currency}</span>
                  </div>
                  <p style={{ fontSize: 14.5, opacity: 0.86, margin: '0 0 22px' }}>
                    {t(plan.subtitle, plan.zhSubtitle, plan.filSubtitle)}
                  </p>

                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: '0 0 24px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 11,
                      fontSize: 14.5,
                    }}
                  >
                    {plan.features.map((feat) => (
                      <li key={feat.en} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <Check
                          size={18}
                          style={{
                            flexShrink: 0,
                            marginTop: 2,
                            color: dark ? '#D9481E' : '#141413',
                          }}
                        />
                        <span>{t(feat.en, feat.zh, feat.fil)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan)}
                    style={{
                      width: '100%',
                      padding: '13px 20px',
                      minHeight: 46,
                      borderRadius: 4,
                      border: 'none',
                      background: dark ? '#D9481E' : '#141413',
                      color: dark ? '#141413' : '#FFFFFF',
                      fontWeight: 700,
                      fontSize: 16,
                      cursor: 'pointer',
                      marginBottom: 12,
                    }}
                  >
                    {t('Buy Now', '立即購買', 'Bumili Ngayon')}
                  </button>
                  <div style={{ fontSize: 12.5, opacity: 0.78, textAlign: 'center' }}>
                    {t(plan.note.en, plan.note.zh, plan.note.fil)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
