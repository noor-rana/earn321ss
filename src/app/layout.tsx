import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'EarnPK - Invest Smart. Earn Daily.',
  description: 'Premium automated investment platform with guaranteed daily returns. Start earning from just $10.',
  keywords: 'investment, crypto, daily profit, earn money, passive income',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <div className="animated-bg" />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a1a2e',
              color: '#e5e7eb',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              borderRadius: '12px',
            },
            success: { iconTheme: { primary: '#22c55e', secondary: '#1a1a2e' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#1a1a2e' } },
          }}
        />
        {children}
      </body>
    </html>
  );
}
