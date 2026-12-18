import React from 'react';
import { Link } from 'react-router-dom';
import { PATCH_NOTES } from '../data/patchNotesData';
import { useLanguage } from '../context/LanguageContext';

export const PatchNotePage: React.FC = () => {
  const { t } = useLanguage();
  const latest = PATCH_NOTES.slice(0, 6);

  return (
    <div className="cb-subpage">
      <div className="cb-subpage-inner">
        <article className="cb-policy-doc">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 24,
            }}
          >
            <h1 style={{ margin: 0, fontSize: 34 }}>{t('Patch Note', '系統更新日誌')}</h1>
            <Link to="/full-patch-notes" className="cb-btn-secondary">
              {t('View Full Patch Notes Archive →', '查看完整更新紀錄 →')}
            </Link>
          </div>

          <p>
            Recent firmware and backend updates for Cryptiva Bits &amp; Cryptiva Bits+:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 22 }}>
            {latest.map((entry, idx) => (
              <section
                key={`${entry.version}-${idx}`}
                style={{
                  border: '1px solid #ECE8F0',
                  borderRadius: 12,
                  padding: '20px 24px',
                  background: '#FAFAFC',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 10,
                  }}
                >
                  <h2 style={{ margin: 0, fontSize: 21 }}>{entry.version}</h2>
                  {entry.date && (
                    <span style={{ fontSize: 14, color: '#8F8898', fontWeight: 600 }}>
                      {entry.date}
                    </span>
                  )}
                </div>
                {entry.lines.map((line, lIdx) => (
                  <p key={lIdx} style={{ margin: '4px 0', fontSize: 15 }}>
                    {line}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
};
