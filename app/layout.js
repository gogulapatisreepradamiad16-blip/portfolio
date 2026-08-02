import './globals.css';
import { Space_Grotesk, Plus_Jakarta_Sans } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata = {
  title: 'Gogulapati Sreeprada — Practice-Based Design & Research',
  description: 'PMRF Doctoral Scholar • IIT Hyderabad | Computational Craft & Product Innovation',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="bg-cream-50 text-charcoal font-body antialiased selection:bg-terracotta selection:text-white">
        {children}
      </body>
    </html>
  );
}