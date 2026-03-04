import { createContext, useContext, useState, ReactNode } from 'react';
import { LicenseStatus } from '@/types';

interface LicenseContextValue {
  status: LicenseStatus | null;
  isLoading: boolean;
  checkStatus: () => Promise<void>;
  restoreLicense: () => Promise<void>;
  activateLicense: (key: string) => Promise<void>;
  deactivateLicense: () => Promise<void>;
  openPurchasePage: () => Promise<void>;
}

// Hardcoded free license status
const FREE_LICENSE_STATUS: LicenseStatus = {
  status: 'licensed',
  trial_days_left: undefined,
  license_type: 'Free',
  license_key: undefined,
  expires_at: undefined,
};

const LicenseContext = createContext<LicenseContextValue | undefined>(undefined);

export function LicenseProvider({ children }: { children: ReactNode }) {
  // Initialize with the free license status directly
  const [status] = useState<LicenseStatus | null>(FREE_LICENSE_STATUS);
  const [isLoading] = useState(false);

  const checkStatus = async () => {
    // App is free - no need to check license status
    return;
  };

  const restoreLicense = async () => {
    // No-op - app is free
    return;
  };

  const activateLicense = async (_key: string) => {
    // No-op - app is free
    return;
  };

  const deactivateLicense = async () => {
    // No-op - app is free
    return;
  };

  const openPurchasePage = async () => {
    // No-op - app is free
    return;
  };

  const value: LicenseContextValue = {
    status,
    isLoading,
    checkStatus,
    restoreLicense,
    activateLicense,
    deactivateLicense,
    openPurchasePage,
  };

  return (
    <LicenseContext.Provider value={value}>
      {children}
    </LicenseContext.Provider>
  );
}

export function useLicense() {
  const context = useContext(LicenseContext);
  if (!context) {
    throw new Error('useLicense must be used within a LicenseProvider');
  }
  return context;
}
