import './globals.css';
import { AppProvider } from '@/components/Providers';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'NEXORA — Le commerce sans frontières',
  description: 'La plateforme internationale qui connecte fournisseurs, vendeurs, clients, livreurs et affiliés.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
