import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resacall',
  description: 'Gestion des appels manqués pour restaurants',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
