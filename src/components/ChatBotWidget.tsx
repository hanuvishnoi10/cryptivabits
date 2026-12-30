import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageSquare, Send, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ChatMsg {
  sender: 'bot' | 'user';
  text: string;
}

const SUGGESTED_QUESTIONS = [
  'What does Cryptiva Bits do?',
  "How's AI Plan work?",
  'Supported SIM Card',
];

const BOT_REPLIES: Record<string, string> = {
  'what does cryptiva bits do?':
    'Cryptiva Bits+ is a scientific calculator with a built-in 4K autofocus camera and AI chat supporting GPT-6.2 Astra, Gemini 4 Neon, Claude Fable 5.2, Custom APIs, Chatroom sharing (up to 10 people), LaTeX display, Online/Offline files, and 240+ classic 82MS calculator functions.',
  "how's ai plan work?":
    'Every Cryptiva Bits+ includes a Free 365-Day AI Plan with 2,000 credits. Afterward you can get the 365-Day AI Plan ($20 USD for 2,000 credits + free unlimited basic models), 500 AI Credits ($5 USD / 365 days), 2,200 AI Credits ($25 USD / 365 days), or bring your own API key. Credit consumption: Text query ≈ 1–1 credits · Image query ≈ 1–2 credits.',
  'supported sim card':
    'The Wi-Fi + 4G version uses a nano 4G IoT SIM card (LTE CAT-1), not included. We recommend global IoT SIMs like Hologram, or tested carriers such as amaysim (AU), SIMBA (SG), DIGI (ES), Partner (IL), Etisalat/du (UAE), FlexiFone/O2 (UK), and EIOT CLUB (US).',
};

export const ChatBotWidget: React.FC = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      sender: 'bot',
      text: 'Hi 👋 Ask me about Cryptiva Bits features, models, or shipping.',
    },
  ]);

  if (pathname !== '/') return null;

  const sendText = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    const matched =
      Object.entries(BOT_REPLIES).find(([k]) => key.includes(k.replace('?', '')))?.[1] ||
      `Thanks for reaching out about "${clean}"! Message us on WhatsApp (+63 948 146 6045), Instagram (@cryptivabits), or support@cryptivabits.com for fast assistance.`;

    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: clean },
      { sender: 'bot', text: matched },
    ]);
    setInput('');
  };

  return (
    <>
      {open && (
        <div className="cb-chatbot-window" role="dialog" aria-label="Cryptiva Bits AI Bot">
          <div
            style={{
              background: '#141413',
              color: '#FFFFFF',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <img
                src="/media/img/chatbot_robot.png"
                alt="Cryptiva Bits AI Bot"
                style={{ width: 28, height: 28, borderRadius: '50%', background: '#FFFFFF', padding: 2 }}
              />
              <span style={{ fontWeight: 700, fontSize: 15 }}>Cryptiva Bits AI Bot</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              style={{ border: 'none', background: 'transparent', color: '#FFFFFF', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>

          <div
            style={{
              flex: 1,
              padding: 16,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              background: '#F4F3EF',
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  padding: '10px 14px',
                  borderRadius: 4,
                  fontSize: 14,
                  lineHeight: 1.5,
                  background: m.sender === 'user' ? '#141413' : '#ECEAE4',
                  color: m.sender === 'user' ? '#FFFFFF' : '#141413',
                }}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div style={{ padding: '10px 12px', borderTop: '1px solid #ECEAE4', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendText(q)}
                  style={{
                    background: '#F2EFF6',
                    border: '1px solid #DFDAE5',
                    borderRadius: 4,
                    padding: '5px 11px',
                    fontSize: 12,
                    color: '#141413',
                    cursor: 'pointer',
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendText(input);
              }}
              style={{ display: 'flex', gap: 8 }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('Message...', '輸入訊息...')}
                style={{
                  flex: 1,
                  height: 38,
                  padding: '0 12px',
                  borderRadius: 8,
                  border: '1px solid #D5D0DC',
                  fontSize: 14,
                }}
              />
              <button
                type="submit"
                aria-label="Send message"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 8,
                  border: 'none',
                  background: '#141413',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <Send size={16} />
              </button>
            </form>
            <div style={{ textAlign: 'center', fontSize: 11, color: '#72706B', marginTop: 6 }}>
              Powered by Cryptiva Bits AI
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        className="cb-chatbot-fab"
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </>
  );
};
