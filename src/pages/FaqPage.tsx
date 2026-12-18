import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, ChevronDown, Link2, Search, X } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_QUESTIONS, type FaqRun } from '../data/faqData';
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

export const FaqPage: React.FC = () => {
  const { t } = useLanguage();
  const { setEnlargeImage } = useModals();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeCategoryId, setActiveCategoryId] = useState<string>(FAQ_CATEGORIES[0]?.id || '');
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(FAQ_QUESTIONS[0]?.id || null);
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const qParam = searchParams.get('questionId');
    if (qParam) {
      const found = FAQ_QUESTIONS.find((q) => q.id === qParam || q.slug === qParam);
      if (found) {
        setActiveCategoryId(found.categoryId);
        setOpenQuestionId(found.id);
      }
    }
  }, [searchParams]);

  const trimmed = query.trim().toLowerCase();

  const filteredQuestions = trimmed
    ? FAQ_QUESTIONS.filter((q) => {
        if (q.question.toLowerCase().includes(trimmed)) return true;
        return q.blocks.some((b) => {
          if (b.type === 'p') return b.runs.some((r) => r.text.toLowerCase().includes(trimmed));
          if (b.type === 'ul' || b.type === 'ol') {
            return b.items.some((item) => item.some((r) => r.text.toLowerCase().includes(trimmed)));
          }
          return false;
        });
      })
    : FAQ_QUESTIONS.filter((q) => q.categoryId === activeCategoryId);

  const handleCopyLink = (id: string) => {
    const url = `${window.location.origin}/faq?questionId=${id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="cb-subpage">
      <div className="cb-subpage-inner" style={{ maxWidth: 960 }}>
        <div style={{ textAlign: 'center', marginBottom: 34 }}>
          <h1 style={{ fontSize: 'clamp(32px, 4.5vw, 48px)', fontWeight: 700, margin: '0 0 12px' }}>
            {t('Frequently Asked Questions', '常見問題與支援')}
          </h1>
          <p style={{ fontSize: 16, color: '#5C5168', margin: '0 0 24px' }}>
            {t(
              'Find answers about setup, Wi-Fi & 4G hotspots, AI credits, camera settings, battery, and shipping.',
              '快速瀏覽系統設定、Wi-Fi 與 4G 熱點、AI 點數、相機解析度、電池與出貨等問題。',
            )}
          </p>

          {/* Search Bar */}
          <div style={{ position: 'relative', maxWidth: 520, margin: '0 auto' }}>
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#8F8898',
              }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('Search for a question...', '搜尋常見問題...')}
              aria-label="Search FAQ"
              style={{
                width: '100%',
                height: 46,
                padding: '0 42px 0 44px',
                borderRadius: 999,
                border: '1px solid #C3BFC7',
                background: '#FFFFFF',
                fontSize: 15,
                boxShadow: '0 4px 14px rgba(40,26,57,0.05)',
              }}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#5C5168',
                }}
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>

        {/* 7 Category Tabs */}
        {!trimmed && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              justifyContent: 'center',
              marginBottom: 28,
            }}
            role="tablist"
            aria-label="FAQ Categories"
          >
            {FAQ_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategoryId(cat.id);
                    const firstInCat = FAQ_QUESTIONS.find((q) => q.categoryId === cat.id);
                    setOpenQuestionId(firstInCat?.id || null);
                    setSearchParams({});
                  }}
                  style={{
                    padding: '9px 18px',
                    borderRadius: 999,
                    border: active ? '1px solid #281A39' : '1px solid #D5D1DC',
                    background: active ? '#281A39' : '#FFFFFF',
                    color: active ? '#FFFFFF' : '#281A39',
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        )}

        {/* Questions List */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 16,
            boxShadow: '0 4px 20px rgba(40, 26, 57, 0.06)',
            overflow: 'hidden',
          }}
        >
          {filteredQuestions.length === 0 ? (
            <div style={{ padding: 48, textAlign: 'center', color: '#5C5168' }}>
              No matching FAQ entries found for "{query}".
            </div>
          ) : (
            filteredQuestions.map((q, idx) => {
              const isOpen = openQuestionId === q.id;
              return (
                <div
                  key={q.id}
                  id={q.id}
                  style={{
                    borderBottom:
                      idx < filteredQuestions.length - 1 ? '1px solid #ECE8F0' : 'none',
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenQuestionId(isOpen ? null : q.id)}
                    style={{
                      width: '100%',
                      padding: '20px 26px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                      background: isOpen ? '#FBF9FD' : '#FFFFFF',
                      border: 'none',
                      textAlign: 'left',
                      fontSize: 17,
                      fontWeight: 700,
                      color: '#281A39',
                      cursor: 'pointer',
                    }}
                  >
                    <span>{q.question}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        padding: '4px 26px 24px',
                        fontSize: 15.5,
                        lineHeight: 1.7,
                        color: '#463A55',
                      }}
                    >
                      {q.blocks.map((block, bIdx) => {
                        if (block.type === 'p') {
                          return (
                            <p key={bIdx} style={{ margin: '0 0 12px' }}>
                              {renderRuns(block.runs)}
                            </p>
                          );
                        }
                        if (block.type === 'ul') {
                          return (
                            <ul key={bIdx} style={{ margin: '0 0 14px', paddingLeft: 22 }}>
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
                            <ol key={bIdx} style={{ margin: '0 0 14px', paddingLeft: 22 }}>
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
                            <div key={bIdx} style={{ margin: '14px 0' }}>
                              <img
                                src={block.src}
                                alt={q.question}
                                onClick={() => setEnlargeImage(block.src)}
                                style={{
                                  maxWidth: '100%',
                                  borderRadius: 10,
                                  border: '1px solid #ECE8F0',
                                  cursor: 'zoom-in',
                                }}
                              />
                            </div>
                          );
                        }
                        if (block.type === 'gallery') {
                          return (
                            <div
                              key={bIdx}
                              style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                                gap: 12,
                                margin: '14px 0',
                              }}
                            >
                              {block.images.map((im) => (
                                <img
                                  key={im}
                                  src={im}
                                  alt={q.question}
                                  onClick={() => setEnlargeImage(im)}
                                  style={{
                                    width: '100%',
                                    borderRadius: 10,
                                    border: '1px solid #ECE8F0',
                                    cursor: 'zoom-in',
                                  }}
                                />
                              ))}
                            </div>
                          );
                        }
                        return null;
                      })}

                      <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          onClick={() => handleCopyLink(q.id)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            fontSize: 13,
                            color: '#5C5168',
                            background: '#F3EFF8',
                            border: 'none',
                            borderRadius: 8,
                            padding: '6px 12px',
                            cursor: 'pointer',
                            fontWeight: 600,
                          }}
                        >
                          {copiedId === q.id ? <Check size={14} /> : <Link2 size={14} />}
                          {copiedId === q.id ? 'Copied link' : 'Copy link'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
