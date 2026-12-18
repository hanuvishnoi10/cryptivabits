import React from 'react';
import { SITE_DOCS } from '../data/sitePagesData';
import { RichDocRenderer } from '../components/RichDocRenderer';

export const ImportantNoticePage: React.FC = () => {
  return (
    <div className="cb-subpage">
      <div className="cb-subpage-inner">
        <article className="cb-policy-doc">
          <RichDocRenderer blocks={SITE_DOCS.importantNotice} />
        </article>
      </div>
    </div>
  );
};
