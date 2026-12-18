import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

interface Plan {
  id: string;
  name: string;
  zhName: string;
  price: number;
  featured?: boolean;
  badge?: string;
  subtitle: string;
  features: string[];
  note: string;
}

const PLANS: Plan[] = [
  {
    id: 'plan-30d',
    name: '30-Day AI Plan',
    zhName: '30 天 AI 方案',
    price: 20,
    featured: true,
    badge: 'Most Popular',
    subtitle: '500 AI Credits valid for 30 days',
    features: [
      '500 AI Credits included for 30 days',
      'Access to all platform AI models + Free model',
      'Ideal for heavy continuous daily study & homework',
      'Instant activation via Device ID in Backend Panel',
    ],
    note: 'Includes GPT6.2 Astra, Gemini 4 Neon, Claude Fable 5.2 & more',
  },
  {
    id: 'plan-100c',
    name: '100 AI Credits',
    zhName: '100 AI 點數',
    price: 5,
    subtitle: 'Valid for 365 days · Top-up pack',
    features: [
      '100 AI Credits valid for 365 days',
      'Access to all platform AI models',
      'Ideal for occasional queries or topping up a 30-Day Plan',
      'Never expires within 1 full year of purchase',
    ],
    note: 'Text query ≈ 1–3 credits · Image query ≈ 1–8 credits',
  },
  {
    id: 'plan-500c',
    name: '500 AI Credits',
    zhName: '500 AI 點數',
    price: 25,
    subtitle: 'Valid for 365 days · Flex pack',
    features: [
      '500 AI Credits valid for 365 days',
      'Access to all platform AI models',
      'Flexible long-term credit balance for an entire academic year',
      'Stacks cleanly with existing plan balances',
    ],
    note: 'Or bring your own API key at zero platform credit cost',
  },
];

export const PricingPlansPage: React.FC = () => {
  const { addItem } = useCart();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSelectPlan = (plan: Plan) => {
    addItem({
      id: plan.id,
      name: plan.name,
      variant: plan.subtitle,
      price: plan.price,
      quantity: 1,
      image: '/media/brand/logo-nav.png',
    });
    navigate('/cart-page');
  };

  return (
    <div className="cb-subpage">
      <div className="cb-subpage-inner" style={{ maxWidth: 1060 }}>
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <h1 style={{ fontSize: 'clamp(32px, 4.5vw, 48px)', fontWeight: 700, margin: '0 0 12px' }}>
            {t('Choose your plan', '選擇適合您的 AI 方案')}
          </h1>
          <p style={{ fontSize: 17, color: '#5C5168', margin: 0 }}>
            {t(
              'Flexible AI access for Cryptiva Bits & Cryptiva Bits+ devices.',
              '專為 Cryptiva Bits 與 Cryptiva Bits+ 打造的彈性 AI 點數方案。',
            )}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 24,
            alignItems: 'stretch',
            marginBottom: 40,
          }}
        >
          {PLANS.map((plan) => {
            const dark = Boolean(plan.featured);
            return (
              <div
                key={plan.id}
                style={{
                  background: dark ? '#281A39' : '#FFFFFF',
                  color: dark ? '#FFFFFF' : '#281A39',
                  borderRadius: 18,
                  padding: '34px 28px',
                  boxShadow: dark
                    ? '0 18px 42px rgba(40, 26, 57, 0.25)'
                    : '0 6px 24px rgba(40, 26, 57, 0.07)',
                  border: dark ? '2px solid #281A39' : '1px solid #E2DFE6',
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
                        background: '#BDE9FB',
                        color: '#281A39',
                        fontSize: 12,
                        fontWeight: 700,
                        padding: '4px 12px',
                        borderRadius: 999,
                        marginBottom: 12,
                      }}
                    >
                      {plan.badge}
                    </span>
                  )}
                  <h2 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 8px' }}>
                    {t(plan.name, plan.zhName)}
                  </h2>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 8 }}>
                    <span style={{ fontSize: 44, fontWeight: 700 }}>${plan.price}</span>
                    <span style={{ fontSize: 15, opacity: 0.78 }}>USD</span>
                  </div>
                  <p style={{ fontSize: 14.5, opacity: 0.86, margin: '0 0 22px' }}>
                    {plan.subtitle}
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
                      <li key={feat} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <Check
                          size={18}
                          style={{
                            flexShrink: 0,
                            marginTop: 2,
                            color: dark ? '#BDE9FB' : '#281A39',
                          }}
                        />
                        <span>{feat}</span>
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
                      borderRadius: 10,
                      border: 'none',
                      background: dark ? '#BDE9FB' : '#281A39',
                      color: dark ? '#281A39' : '#FFFFFF',
                      fontWeight: 700,
                      fontSize: 16,
                      cursor: 'pointer',
                      marginBottom: 12,
                    }}
                  >
                    {t('Buy Now', '立即購買')}
                  </button>
                  <div style={{ fontSize: 12.5, opacity: 0.75, textAlign: 'center' }}>
                    {plan.note}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 16,
            padding: '28px 32px',
            boxShadow: '0 4px 16px rgba(40, 26, 57, 0.05)',
            textAlign: 'center',
          }}
        >
          <img
            src="/media/img/74a8a2_8dfc25d2855640d99cec180a3309164b~mv2.png"
            alt="Cryptiva Bits AI Pricing Options Overview"
            style={{ width: 'min(760px, 100%)', margin: '0 auto 18px', borderRadius: 12 }}
          />
          <p style={{ margin: '0 0 8px', fontWeight: 600, color: '#281A39' }}>
            All prices are displayed and charged in USD.
          </p>
          <p style={{ margin: 0, fontSize: 14.5, color: '#5C5168' }}>
            All credits are non-transferable, non-refundable, non-withdrawable, and cannot be exchanged for cash. Have questions? Check our{' '}
            <Link to="/faq" style={{ textDecoration: 'underline', fontWeight: 600, color: '#281A39' }}>
              AI FAQ
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
};
