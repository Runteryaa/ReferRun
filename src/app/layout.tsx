import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ReferRun',
  description: 'Search and find the best promo codes and referral links.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
