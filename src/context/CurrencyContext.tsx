import React, { createContext, useContext, useState } from 'react';

export type CurrencyCode = 'USD' | 'EUR' | 'INR' | 'PHP';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rate: number;
  locale: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', label: 'USD ($)', rate: 1, locale: 'en-US' },
  EUR: { code: 'EUR', symbol: '€', label: 'EUR (€)', rate: 0.92, locale: 'en-IE' },
  INR: { code: 'INR', symbol: '₹', label: 'INR (₹)', rate: 100, locale: 'en-IN' },
  PHP: { code: 'PHP', symbol: '₱', label: 'PHP (₱)', rate: 58, locale: 'en-PH' },
};

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (next: CurrencyCode) => void;
  config: CurrencyConfig;
  convertFromUsd: (usdAmount: number) => number;
  formatPrice: (usdAmount: number, options?: { compactWhole?: boolean }) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    const saved = localStorage.getItem('cb_currency') as CurrencyCode | null;
    return saved && saved in CURRENCIES ? saved : 'USD';
  });

  const setCurrency = (next: CurrencyCode) => {
    setCurrencyState(next);
    localStorage.setItem('cb_currency', next);
  };

  const config = CURRENCIES[currency];

  const convertFromUsd = (usdAmount: number) => usdAmount * config.rate;

  const formatPrice = (usdAmount: number, options?: { compactWhole?: boolean }) => {
    const raw = usdAmount * config.rate;
    const isIntUsd = Math.abs(usdAmount - Math.round(usdAmount)) < 0.001;
    const forceWhole =
      options?.compactWhole ||
      currency === 'INR' ||
      currency === 'PHP' ||
      (currency === 'USD' && isIntUsd) ||
      (currency === 'EUR' && isIntUsd);

    const decimals = forceWhole ? 0 : 2;
    const rounded = forceWhole ? Math.round(raw) : Math.round(raw * 100) / 100;
    const formatted = rounded.toLocaleString(config.locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    return `${config.symbol}${formatted}`;
  };

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, config, convertFromUsd, formatPrice }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider');
  return ctx;
};
