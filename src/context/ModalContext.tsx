import React, { createContext, useContext, useState } from 'react';
import { VodItem } from '../data/vodData';

interface ModalContextValue {
  loginOpen: boolean;
  setLoginOpen: (open: boolean) => void;
  userEmail: string | null;
  loginAs: (email: string) => void;
  logout: () => void;
  activeVideo: VodItem | null;
  setActiveVideo: (video: VodItem | null) => void;
  notifyProduct: { title: string; variant: string } | null;
  setNotifyProduct: (p: { title: string; variant: string } | null) => void;
  enlargeImage: string | null;
  setEnlargeImage: (src: string | null) => void;
}

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loginOpen, setLoginOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(() => localStorage.getItem('cb_user_email'));
  const [activeVideo, setActiveVideo] = useState<VodItem | null>(null);
  const [notifyProduct, setNotifyProduct] = useState<{ title: string; variant: string } | null>(null);
  const [enlargeImage, setEnlargeImage] = useState<string | null>(null);

  const loginAs = (email: string) => {
    setUserEmail(email);
    localStorage.setItem('cb_user_email', email);
    setLoginOpen(false);
  };

  const logout = () => {
    setUserEmail(null);
    localStorage.removeItem('cb_user_email');
  };

  return (
    <ModalContext.Provider
      value={{
        loginOpen,
        setLoginOpen,
        userEmail,
        loginAs,
        logout,
        activeVideo,
        setActiveVideo,
        notifyProduct,
        setNotifyProduct,
        enlargeImage,
        setEnlargeImage,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModals = () => {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModals must be used within ModalProvider');
  return ctx;
};
