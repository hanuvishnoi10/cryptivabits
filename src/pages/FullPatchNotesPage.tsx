import React from 'react';
import { Link } from 'react-router-dom';
import { PATCH_NOTES } from '../data/patchNotesData';
import { useLanguage } from '../context/LanguageContext';

export const FullPatchNotesPage: React.FC = () => {
  const { t } = useLanguage();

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
              gap: 12,
              marginBottom: 24,
            }}
          >
            <h1 style={{ margin: 0, fontSize: 34 }}>{t('Full Patch Notes', '完整更新紀錄')}</h1>
            <Link to="/patch-note" style={{ textDecoration: 'underline', fontWeight: 600 }}>
              ← Back to Latest Patch Notes
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {PATCH_NOTES.map((entry, idx) => (
              <section
                key={`${entry.version}-${idx}`}
                style={{
                  borderBottom: idx < PATCH_NOTES.length - 1 ? '1px solid #EAE6F0' : 'none',
                  paddingBottom: 20,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <h2 style={{ margin: 0, fontSize: 20, color: '#141413' }}>{entry.version}</h2>
                  {entry.date && (
                    <span style={{ fontSize: 13.5, color: '#72706B', fontWeight: 600 }}>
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
