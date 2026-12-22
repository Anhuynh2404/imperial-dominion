import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Imperial Dominion — Command Console',
  description:
    'Game chiến thuật quản lý lãnh thổ, giao đấu đội hình và triều đình thời gian thực.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
