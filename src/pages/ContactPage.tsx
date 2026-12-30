import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal } from '../components/ScrollReveal';

const INSTAGRAM_HANDLE = 'cryptivabits';
const INSTAGRAM_URL = 'https://www.instagram.com/cryptivabits/';
const PHONE_DISPLAY = '+63 948 146 6045';
const PHONE_TEL = 'tel:+639481466045';
const WHATSAPP_URL = 'https://wa.me/639481466045';
const SUPPORT_EMAIL = 'support@cryptivabits.com';

const INQUIRY_TOPICS = [
  'Order Status / Tracking',
  'Order Cancellation / Change',
  'Returns, Warranty & Damaged Parcel',
  'Wi-Fi / 4G SIM Setup Help',
  'AI Plans & Credits',
  'Bulk / Reseller Inquiry',
  'Consumer Complaint / Grievance',
  'General Question',
];

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [message, setMessage] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitError(null);
    setSubmitting(true);
    try {
      const apiBase = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
      const res = await fetch(`${apiBase}/api/support-ticket`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          orderRef: orderRef.trim(),
          message: message.trim(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ticketId) {
        throw new Error(json.error || 'Could not submit your message. Please try again.');
      }
      setTicketId(json.ticketId);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit right now. Please contact us via WhatsApp or email.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setTicketId(null);
    setName('');
    setEmail('');
    setPhone('');
    setOrderRef('');
    setMessage('');
  };

  return (
    <div className="cb-subpage" style={{ background: '#F4F3EF' }}>
      <div className="cb-subpage-inner" style={{ maxWidth: 1080 }}>
        {/* Header Banner */}
        <ScrollReveal>
          <div
            style={{
              background: '#141413',
              color: '#FFFFFF',
              borderRadius: 4,
              padding: 'clamp(24px, 4vw, 44px) clamp(18px, 4vw, 36px)',
              marginBottom: 28,
              boxShadow: '0 14px 36px rgba(20, 20, 19, 0.16)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 24,
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <span
                style={{
                  display: 'inline-block',
                  background: '#D9481E',
                  color: '#141413',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  padding: '4px 12px',
                  borderRadius: 999,
                  marginBottom: 14,
                  textTransform: 'uppercase',
                }}
              >
                {t('Customer Care & Direct Channels', '客戶服務與直接聯絡管道')}
              </span>
              <h1 style={{ fontSize: 'clamp(32px, 4.4vw, 46px)', fontWeight: 700, margin: '0 0 12px', color: '#FFFFFF' }}>
                {t('Contact Cryptiva Bits', '聯絡 Cryptiva Bits')}
              </h1>
              <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.6, color: 'rgba(244, 243, 239, 0.88)' }}>
                {t(
                  'Reach us directly via Instagram, phone, WhatsApp, email, or submit a tracked support ticket below. We acknowledge complaints within 48 hours.',
                  '歡迎透過 Instagram、電話、WhatsApp、電郵直接聯絡我們，或在下方提交附帶編號的客服工單。',
                )}
              </p>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.09)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: 4,
                padding: '18px 22px',
                minWidth: 230,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 6 }}>
                <Clock size={17} color="#D9481E" />
                <span>{t('Support Hours', '服務時間')}</span>
              </div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.86)', lineHeight: 1.55 }}>
                Monday to Saturday
                <br />
                11:00–20:00 HKT (08:30–17:30 IST)
                <br />
                Ack: 48h · Redressal: 1 month
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Primary Contact Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
            gap: 18,
            marginBottom: 32,
          }}
        >
          {/* Instagram Card */}
          <ScrollReveal delayMs={0}>
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 4,
                padding: '26px 24px',
                boxShadow: '0 4px 18px rgba(20, 20, 19, 0.06)',
                border: '1px solid rgba(20, 20, 19, 0.06)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 4,
                    background: '#ECEAE4',
                    color: '#141413',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                  }}
                >
                  <Instagram size={22} />
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 6px', color: '#141413' }}>
                  Instagram
                </h2>
                <p style={{ fontSize: 17, fontWeight: 700, color: '#141413', margin: '0 0 8px' }}>
                  @{INSTAGRAM_HANDLE}
                </p>
                <p style={{ fontSize: 14.5, color: '#575550', lineHeight: 1.55, margin: '0 0 18px' }}>
                  {t(
                    'Follow and DM us for product demos, restock alerts, and quick pre-order assistance.',
                    '追蹤並私訊 @cryptivabits 獲取產品示範、補貨通知與快速客服支援。',
                  )}
                </p>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cb-btn-primary"
                  style={{ padding: '10px 16px', fontSize: 14, gap: 6 }}
                >
                  <span>{t('Open Instagram', '前往 Instagram')}</span>
                  <ExternalLink size={15} />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('ig', `@${INSTAGRAM_HANDLE}`)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '10px 14px',
                    borderRadius: 999,
                    border: '1px solid #D8D5CD',
                    background: '#FFFFFF',
                    color: '#141413',
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {copiedKey === 'ig' ? <Check size={14} /> : <Copy size={14} />}
                  {copiedKey === 'ig' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Phone / WhatsApp Card */}
          <ScrollReveal delayMs={70}>
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 4,
                padding: '26px 24px',
                boxShadow: '0 4px 18px rgba(20, 20, 19, 0.06)',
                border: '1px solid rgba(20, 20, 19, 0.06)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 4,
                    background: '#ECEAE4',
                    color: '#141413',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                  }}
                >
                  <Phone size={22} />
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 6px', color: '#141413' }}>
                  {t('Phone & WhatsApp', '電話與 WhatsApp')}
                </h2>
                <p style={{ fontSize: 17, fontWeight: 700, color: '#141413', margin: '0 0 8px' }}>
                  {PHONE_DISPLAY}
                </p>
                <p style={{ fontSize: 14.5, color: '#575550', lineHeight: 1.55, margin: '0 0 18px' }}>
                  {t(
                    'Call directly or message us on WhatsApp for order tracking, SIM guidance, or urgent delivery inquiries.',
                    '可直接撥打電話或傳送 WhatsApp 訊息查詢訂單、SIM 卡設定或配送協助。',
                  )}
                </p>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a
                  href={PHONE_TEL}
                  className="cb-btn-primary"
                  style={{ padding: '10px 16px', fontSize: 14, gap: 6 }}
                >
                  <Phone size={15} />
                  <span>{t('Call', '撥打')}</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cb-btn-secondary"
                  style={{ padding: '10px 14px', fontSize: 14, gap: 6 }}
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PHONE_DISPLAY)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '10px 14px',
                    borderRadius: 999,
                    border: '1px solid #D8D5CD',
                    background: '#FFFFFF',
                    color: '#141413',
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {copiedKey === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                  {copiedKey === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Email & Official Tickets Card */}
          <ScrollReveal delayMs={140}>
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 4,
                padding: '26px 24px',
                boxShadow: '0 4px 18px rgba(20, 20, 19, 0.06)',
                border: '1px solid rgba(20, 20, 19, 0.06)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 4,
                    background: '#ECEAE4',
                    color: '#141413',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                  }}
                >
                  <Mail size={22} />
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 6px', color: '#141413' }}>
                  {t('Email Support', '電子郵件支援')}
                </h2>
                <p style={{ fontSize: 16.5, fontWeight: 700, color: '#141413', margin: '0 0 8px', wordBreak: 'break-all' }}>
                  {SUPPORT_EMAIL}
                </p>
                <p style={{ fontSize: 14.5, color: '#575550', lineHeight: 1.55, margin: '0 0 18px' }}>
                  {t(
                    'Official channel for order cancellations, return authorisations, damaged parcel photos, and grievance requests.',
                    '辦理訂單取消、退貨授權、貨損回報與正式客訴申訴之官方電子郵件信箱。',
                  )}
                </p>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="cb-btn-primary"
                  style={{ padding: '10px 16px', fontSize: 14, gap: 6 }}
                >
                  <Mail size={15} />
                  <span>{t('Send Email', '寄送電郵')}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', SUPPORT_EMAIL)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '10px 14px',
                    borderRadius: 999,
                    border: '1px solid #D8D5CD',
                    background: '#FFFFFF',
                    color: '#141413',
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {copiedKey === 'email' ? <Check size={14} /> : <Copy size={14} />}
                  {copiedKey === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Two-Column Support Ticket Form + Quick Answers & Compliance */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
            gap: 24,
            alignItems: 'start',
          }}
        >
          {/* Left: Tracked Support Ticket Form */}
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 4,
              padding: 'clamp(22px, 3.5vw, 32px) clamp(18px, 3vw, 28px)',
              boxShadow: '0 4px 20px rgba(20, 20, 19, 0.06)',
              border: '1px solid rgba(20, 20, 19, 0.06)',
            }}
          >
            {ticketId ? (
              <div style={{ textAlign: 'center', padding: '24px 8px' }}>
                <CheckCircle2 size={52} color="#19703B" style={{ margin: '0 auto 14px' }} />
                <h2 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px', color: '#141413' }}>
                  {t('Support Ticket Created', '客服工單已建立')}
                </h2>
                <p style={{ color: '#575550', margin: '0 0 18px', fontSize: 15, lineHeight: 1.6 }}>
                  {t(
                    'Save your reference number below. Keep this ID handy when following up via WhatsApp, Instagram DM, or email.',
                    '請保留以下工單追蹤編號，日後透過 WhatsApp、Instagram 或電郵查詢時可提供給我們。',
                  )}
                </p>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    background: '#ECEAE4',
                    padding: '10px 18px',
                    borderRadius: 4,
                    fontWeight: 700,
                    fontSize: 18,
                    color: '#141413',
                    marginBottom: 22,
                  }}
                >
                  <span>{ticketId}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy('ticket', ticketId)}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #D8D5CD',
                      borderRadius: 6,
                      padding: '4px 8px',
                      cursor: 'pointer',
                      fontSize: 12,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    {copiedKey === 'ticket' ? <Check size={13} /> : <Copy size={13} />}
                    {copiedKey === 'ticket' ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <a
                    href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                      `Hi Cryptiva Bits, following up on ticket ${ticketId} (${topic}).`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cb-btn-primary"
                  >
                    Follow up on WhatsApp
                  </a>
                  <button type="button" onClick={resetForm} className="cb-btn-secondary">
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px', color: '#141413' }}>
                  {t('Send Us a Message', '傳送線上支援訊息')}
                </h2>
                <p style={{ margin: '0 0 22px', fontSize: 14.5, color: '#575550' }}>
                  {t(
                    'Receive an instant ticket reference number. Include your Order number if asking about shipping, cancellation, or returns.',
                    '送出後可立即取得工單追蹤編號。如屬訂單問題，請附上訂單編號。',
                  )}
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 6 }}>
                      {t('Inquiry Topic', '問題類型')}
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      style={{
                        width: '100%',
                        height: 42,
                        padding: '0 12px',
                        borderRadius: 8,
                        border: '1px solid #C6C2B8',
                        background: '#FFFFFF',
                        fontSize: 14.5,
                      }}
                    >
                      {INQUIRY_TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 6 }}>
                        {t('Full Name', '姓名')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        style={{
                          width: '100%',
                          height: 42,
                          padding: '0 12px',
                          borderRadius: 8,
                          border: '1px solid #C6C2B8',
                          fontSize: 14.5,
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 6 }}>
                        {t('Email Address', '電子郵件')} *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        style={{
                          width: '100%',
                          height: 42,
                          padding: '0 12px',
                          borderRadius: 8,
                          border: '1px solid #C6C2B8',
                          fontSize: 14.5,
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 6 }}>
                        {t('Phone / WhatsApp (optional)', '聯絡電話 (選填)')}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+63 ..."
                        style={{
                          width: '100%',
                          height: 42,
                          padding: '0 12px',
                          borderRadius: 8,
                          border: '1px solid #C6C2B8',
                          fontSize: 14.5,
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 6 }}>
                        {t('Order Number (optional)', '訂單編號 (選填)')}
                      </label>
                      <input
                        type="text"
                        value={orderRef}
                        onChange={(e) => setOrderRef(e.target.value)}
                        placeholder="e.g. CB-10482"
                        style={{
                          width: '100%',
                          height: 42,
                          padding: '0 12px',
                          borderRadius: 8,
                          border: '1px solid #C6C2B8',
                          fontSize: 14.5,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <label style={{ fontSize: 13.5, fontWeight: 600 }}>
                        {t('Message / Issue Summary', '詳細內容')} *
                      </label>
                      <span style={{ fontSize: 12, color: '#72706B' }}>{message.length} / 1500</span>
                    </div>
                    <textarea
                      required
                      maxLength={1500}
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe how we can help (include device model, SIM carrier, or issue details)..."
                      style={{
                        width: '100%',
                        padding: 12,
                        borderRadius: 8,
                        border: '1px solid #C6C2B8',
                        fontSize: 14.5,
                        resize: 'vertical',
                      }}
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      style={{
                        padding: '10px 12px',
                        borderRadius: 6,
                        background: '#FDECEC',
                        border: '1px solid #F5C2C2',
                        color: '#991B1B',
                        fontSize: 13.5,
                      }}
                    >
                      {submitError}
                    </div>
                  )}

                  <button type="submit" className="cb-btn-primary" disabled={submitting} style={{ gap: 8 }}>
                    <Send size={16} />
                    <span>{submitting ? 'Submitting…' : t('Submit Ticket', '提交客服工單')}</span>
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Right: Quick Answers & Redressal Information */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 4,
                padding: '28px 26px',
                boxShadow: '0 4px 20px rgba(20, 20, 19, 0.06)',
                border: '1px solid rgba(20, 20, 19, 0.06)',
              }}
            >
              <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 14px', color: '#141413' }}>
                {t('Self-Service Quick Links', '自助排查與常見指南')}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Link
                  to="/faq"
                  style={{
                    padding: '12px 14px',
                    borderRadius: 4,
                    background: '#F4F3EF',
                    color: '#141413',
                    fontWeight: 600,
                    fontSize: 14.5,
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>Browse All FAQs</span>
                  <span>→</span>
                </Link>
                <Link
                  to="/ai-plan-policy"
                  style={{
                    padding: '12px 14px',
                    borderRadius: 4,
                    background: '#F4F3EF',
                    color: '#141413',
                    fontWeight: 600,
                    fontSize: 14.5,
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>AI Plan &amp; Acceptable Use</span>
                  <span>→</span>
                </Link>
                <Link
                  to="/s/f/why-can-t-my-7-cal"
                  style={{
                    padding: '12px 14px',
                    borderRadius: 4,
                    background: '#F4F3EF',
                    color: '#141413',
                    fontWeight: 600,
                    fontSize: 14.5,
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>4G IoT SIM Connection Guide</span>
                  <span>→</span>
                </Link>
                <Link
                  to="/shipping-policy"
                  style={{
                    padding: '12px 14px',
                    borderRadius: 4,
                    background: '#F4F3EF',
                    color: '#141413',
                    fontWeight: 600,
                    fontSize: 14.5,
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>Shipping &amp; Delivery Policy</span>
                  <span>→</span>
                </Link>
                <Link
                  to="/return-refund-warranty-policy"
                  style={{
                    padding: '12px 14px',
                    borderRadius: 4,
                    background: '#F4F3EF',
                    color: '#141413',
                    fontWeight: 600,
                    fontSize: 14.5,
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>Returns, Refunds &amp; Warranty</span>
                  <span>→</span>
                </Link>
                <Link
                  to="/terms-and-conditions#section-12"
                  style={{
                    padding: '12px 14px',
                    borderRadius: 4,
                    background: '#F4F3EF',
                    color: '#141413',
                    fontWeight: 600,
                    fontSize: 14.5,
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>Terms §12: Complaints &amp; Governing Law</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 4,
                padding: '26px',
                boxShadow: '0 4px 20px rgba(20, 20, 19, 0.06)',
                border: '1px solid rgba(20, 20, 19, 0.06)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <ShieldCheck size={20} color="#141413" />
                <h2 style={{ fontSize: 19, fontWeight: 700, margin: 0, color: '#141413' }}>
                  {t('Official Contact & Disclosures', '官方聯絡資訊與聲明')}
                </h2>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14.5, color: '#3A3935', lineHeight: 1.7 }}>
                <li><strong>Legal seller:</strong> Cryptiva</li>
                <li><strong>Website:</strong> <a href="https://cryptiva.in/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', fontWeight: 600 }}>https://cryptiva.in/</a></li>
                <li><strong>Business location:</strong> Gurgaon, Haryana, India</li>
                <li><strong>Branch locations:</strong> [addresses of all branches or confirm none]</li>
                <li><strong>Customer care:</strong> <a href={`mailto:${SUPPORT_EMAIL}`} style={{ textDecoration: 'underline', fontWeight: 600 }}>{SUPPORT_EMAIL}</a></li>
                <li><strong>Instagram:</strong> <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', fontWeight: 600 }}>@{INSTAGRAM_HANDLE}</a></li>
                <li><strong>Phone / WhatsApp:</strong> <a href={PHONE_TEL} style={{ textDecoration: 'underline', fontWeight: 600 }}>{PHONE_DISPLAY}</a></li>
                <li><strong>Support hours:</strong> Monday to Saturday, 11:00–20:00 HKT (08:30–17:30 IST)</li>
                <li><strong>Business registrations and importer details:</strong> [applicable details]</li>
                <li><strong>Nodal officer:</strong> For further correspondence with the nodal officer, email <a href="mailto:premiumtgsa@gmail.com" style={{ textDecoration: 'underline', fontWeight: 600 }}>premiumtgsa@gmail.com</a>.</li>
                <li><strong>Grievance officer:</strong> [Full name and designation] • [direct email, phone and address]. File a complaint by email or through customer care.</li>
                <li><strong>Return collection:</strong> Contact Cryptiva before sending anything back. We arrange courier pickup for approved returns and provide collection instructions privately. Please do not send parcels to our registered office or the sender address on your package unless we direct you to do so. If pickup is unavailable, we will arrange another return method with you.</li>
                <li><strong>How we handle complaints:</strong> We acknowledge receipt within 48 hours and redress complaints within one month of receipt. We assess the order records, ask only for relevant additional information and explain the outcome in writing. You may request review by the grievance officer. An optional replacement wait does not extend the complaint deadline. You remain free to approach a competent authority.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
