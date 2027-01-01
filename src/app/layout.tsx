import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Darell Damiri — Frontend Developer & Software Engineering Portfolio',
  description:
    'Interactive portfolio of Darell Damiri — Computer Science student, Frontend Developer, and Hardware Systems Enthusiast.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${jakarta.className} antialiased selection:bg-sky-500 selection:text-white`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}