import './globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Consultor de Imóveis de Luxo',
  description: 'Portfólio de propriedades exclusivas e atendimento personalizado.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://demo-imoveis.vercel.app'),
  openGraph: {
    title: 'Consultor de Imóveis de Luxo',
    description: 'Portfólio de propriedades exclusivas e atendimento personalizado.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
