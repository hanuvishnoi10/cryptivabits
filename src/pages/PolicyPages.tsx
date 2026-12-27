import React from 'react';
import { SITE_DOCS } from '../data/sitePagesData';
import { RichDocRenderer } from '../components/RichDocRenderer';

const PolicyDocWrapper: React.FC<{ docKey: string }> = ({ docKey }) => (
  <div className="cb-subpage">
    <div className="cb-subpage-inner">
      <article className="cb-policy-doc">
        <RichDocRenderer blocks={SITE_DOCS[docKey] || []} />
      </article>
    </div>
  </div>
);

export const TermsPage: React.FC = () => <PolicyDocWrapper docKey="terms" />;
export const PrivacyPage: React.FC = () => <PolicyDocWrapper docKey="privacy" />;
export const ShippingPage: React.FC = () => <PolicyDocWrapper docKey="shipping" />;
export const ReturnPolicyPage: React.FC = () => <PolicyDocWrapper docKey="returnPolicy" />;
export const AiPlanPolicyPage: React.FC = () => <PolicyDocWrapper docKey="aiPlanPolicy" />;
