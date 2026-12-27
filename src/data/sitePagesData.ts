export interface DocBlock {
  kind: 'h1' | 'h2' | 'h3' | 'li' | 'p' | 'blockquote';
  text: string;
}

import {
  AI_PLAN_POLICY_BLOCKS,
  IMPORTANT_NOTICE_BLOCKS,
  PRIVACY_BLOCKS,
  RETURN_POLICY_BLOCKS,
  SHIPPING_BLOCKS,
} from './policySuiteData';
import { TERMS_BLOCKS } from './termsData';

export const SITE_DOCS: Record<string, DocBlock[]> = {
  importantNotice: IMPORTANT_NOTICE_BLOCKS,
  terms: TERMS_BLOCKS,
  privacy: PRIVACY_BLOCKS,
  shipping: SHIPPING_BLOCKS,
  returnPolicy: RETURN_POLICY_BLOCKS,
  aiPlanPolicy: AI_PLAN_POLICY_BLOCKS,
};
