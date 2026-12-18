import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Unlock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const UserManualPage: React.FC = () => {
  const { t } = useLanguage();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [unlocked, setUnlocked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = password.trim().toLowerCase();
    if (!cleaned) {
      setError('Please enter your password.');
      return;
    }
    if (cleaned === 'cryptivabits' || cleaned === 'demo') {
      setError('');
      setUnlocked(true);
    } else {
      setError('Wrong password. Try again — or click "Unlock Demo Preview" below.');
    }
  };

  if (!unlocked) {
    return (
      <div className="cb-subpage" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 16,
            padding: '46px 36px',
            maxWidth: 440,
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 8px 32px rgba(40, 26, 57, 0.08)',
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: '#F3EFF8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 18px',
              color: '#281A39',
            }}
          >
            <Lock size={26} />
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 700, margin: '0 0 8px', color: '#281A39' }}>
            {t('Guest Area', '訪客專區')}
          </h1>
          <p style={{ margin: '0 0 24px', color: '#5C5168', fontSize: 15 }}>
            {t(
              'Please enter the password included with your Cryptiva Bits package to view the User Manual.',
              '請輸入包裝隨附密碼以檢視 Cryptiva Bits 使用手冊。',
            )}
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="Enter password"
              style={{
                height: 44,
                padding: '0 14px',
                borderRadius: 8,
                border: '1px solid #C3BFC7',
                fontSize: 15,
              }}
            />
            {error && <div style={{ color: '#B3261E', fontSize: 13.5 }}>{error}</div>}
            <button type="submit" className="cb-btn-primary" style={{ width: '100%' }}>
              Go
            </button>
          </form>

          <button
            type="button"
            onClick={() => setUnlocked(true)}
            style={{
              marginTop: 16,
              background: 'transparent',
              border: 'none',
              color: '#5C5168',
              fontSize: 13.5,
              textDecoration: 'underline',
              cursor: 'pointer',
            }}
          >
            Unlock Demo Preview
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cb-subpage">
      <div className="cb-subpage-inner">
        <article className="cb-policy-doc">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#19703B', marginBottom: 10 }}>
            <Unlock size={18} />
            <span style={{ fontSize: 13, fontWeight: 700 }}>MANUAL UNLOCKED</span>
          </div>
          <h1 style={{ marginTop: 0, fontSize: 34 }}>Cryptiva Bits / Cryptiva Bits+ User Manual</h1>

          <h2>1. Switching Between Calculator Mode &amp; AI Mode</h2>
          <ul>
            <li><strong>Enter AI Mode:</strong> Input your 4-digit passcode shortcut in standard Calculator Mode or use your quick unlock key sequence configured during setup.</li>
            <li><strong>Exit AI Mode:</strong> Press the quick exit shortcut or AC to return immediately to standard KK-82MS-D scientific calculations.</li>
          </ul>

          <h2>2. Connecting Wi-Fi or 4G LTE</h2>
          <ul>
            <li>Open <strong>4. Setting → Internet → Connect WiFi</strong> to scan and join a 2.4 GHz or 5 GHz (Cryptiva Bits+) network.</li>
            <li>For Captive Portal networks (e.g., school/dorm Wi-Fi) or WPA2-Enterprise certificates, ensure firmware <strong>v1.4.8</strong> or higher is installed.</li>
            <li>For Wi-Fi+4G units, insert an activated nano IoT SIM card before powering on.{' '}
              <Link to="/s/f/why-can-t-my-7-cal" style={{ textDecoration: 'underline', fontWeight: 600 }}>
                4G Troubleshooting →
              </Link>
            </li>
          </ul>

          <h2>3. Taking Photos &amp; Asking AI</h2>
          <ul>
            <li>Open <strong>1. AI Chat</strong>, aim the rear 4K/2K autofocus camera 15–25 cm over the problem sheet under bright lighting, and press <strong>=</strong> to capture.</li>
            <li>Enable <strong>Live Camera Preview</strong> &amp; <strong>Image Preview</strong> in settings to confirm framing before upload.</li>
            <li>Use <strong>Upload PDF to AI</strong> or manage custom system prompts and frontier models directly in your Cryptiva Bits Backend Panel.</li>
          </ul>

          <h2>4. Firmware Updates</h2>
          <p>
            Navigate to <strong>Setting → Update</strong> while connected to Wi-Fi to check for OTA firmware releases. See latest notes on the{' '}
            <Link to="/patch-note" style={{ textDecoration: 'underline', fontWeight: 600 }}>
              Patch Notes
            </Link>{' '}
            page.
          </p>
        </article>
      </div>
    </div>
  );
};
