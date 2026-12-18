import React from 'react';
import { Link } from 'react-router-dom';
import { FAQ_QUESTIONS, type FaqRun } from '../data/faqData';
import { useLanguage } from '../context/LanguageContext';
import { useModals } from '../context/ModalContext';

const renderRuns = (runs: FaqRun[]) =>
  runs.map((run, idx) => {
    const content = run.text.split('\n').map((part, pIdx) => (
      <React.Fragment key={pIdx}>
        {pIdx > 0 && <br />}
        {part}
      </React.Fragment>
    ));

    let node: React.ReactNode = content;
    if (run.bold) node = <strong key={`b-${idx}`}>{node}</strong>;
    if (run.italic) node = <em key={`i-${idx}`}>{node}</em>;
    if (run.underline) node = <u key={`u-${idx}`}>{node}</u>;

    if (run.link) {
      const isInternal = run.link.startsWith('/');
      return isInternal ? (
        <Link
          key={idx}
          to={run.link}
          style={{ color: '#281A39', textDecoration: 'underline', fontWeight: 600 }}
        >
          {node}
        </Link>
      ) : (
        <a
          key={idx}
          href={run.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#281A39', textDecoration: 'underline', fontWeight: 600 }}
        >
          {node}
        </a>
      );
    }

    return <React.Fragment key={idx}>{node}</React.Fragment>;
  });

export const Guide4GPage: React.FC = () => {
  const { t } = useLanguage();
  const { setEnlargeImage } = useModals();

  const faq4g = FAQ_QUESTIONS.find(
    (q) =>
      q.slug.includes('why-can-t-my-cryptiva-bits') ||
      (q.categoryId === 'f89140bc-7dc2-4fe0-a4f5-a5b6f3f564ae' &&
        q.question.toLowerCase().includes('4g network')),
  );

  return (
    <div className="cb-subpage">
      <div className="cb-subpage-inner">
        <article className="cb-policy-doc">
          <div style={{ marginBottom: 18, fontSize: 14, color: '#5C5168' }}>
            <Link to="/faq" style={{ textDecoration: 'underline' }}>
              {t('Frequently Asked Questions', '常見問題')}
            </Link>{' '}
            / <span style={{ color: '#281A39', fontWeight: 600 }}>WiFi &amp; 4G version</span>
          </div>

          <h1 style={{ marginTop: 0, fontSize: 30 }}>
            {faq4g
              ? faq4g.question
              : "Why can’t my Cryptiva Bits connect to the 4G network? (Recommended Setup Guide)"}
          </h1>

          {faq4g ? (
            <div>
              {faq4g.blocks.map((block, bIdx) => {
                if (block.type === 'p') {
                  return (
                    <p key={bIdx} style={{ margin: '0 0 14px' }}>
                      {renderRuns(block.runs)}
                    </p>
                  );
                }
                if (block.type === 'ul') {
                  return (
                    <ul key={bIdx} style={{ paddingLeft: 24, margin: '8px 0 16px' }}>
                      {block.items.map((it, iIdx) => (
                        <li key={iIdx} style={{ marginBottom: 6 }}>
                          {renderRuns(it)}
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === 'ol') {
                  return (
                    <ol key={bIdx} style={{ paddingLeft: 24, margin: '8px 0 16px' }}>
                      {block.items.map((it, iIdx) => (
                        <li key={iIdx} style={{ marginBottom: 6 }}>
                          {renderRuns(it)}
                        </li>
                      ))}
                    </ol>
                  );
                }
                if (block.type === 'img') {
                  return (
                    <img
                      key={bIdx}
                      src={block.src}
                      alt="4G SIM Setup Diagram"
                      onClick={() => setEnlargeImage(block.src)}
                      style={{ maxWidth: '100%', borderRadius: 10, margin: '14px 0', cursor: 'zoom-in' }}
                    />
                  );
                }
                return null;
              })}
            </div>
          ) : (
            <p>
              Insert an activated nano IoT SIM card before turning on your device and configure the carrier APN in Setting → Internet → LTE Setting.
            </p>
          )}

          <div style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/faq" className="cb-btn-secondary">
              {t('Browse All 49 FAQ Topics', '瀏覽全部常見問題')}
            </Link>
            <Link to="/product-page/ai-calculator-with-camera" className="cb-btn-primary">
              {t('Back to Cryptiva Bits+', '返回 Cryptiva Bits+')}
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
};
