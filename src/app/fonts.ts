import { Anton, Cormorant_Garamond, Inter } from 'next/font/google';

// Brand typefaces (shared identity with the coaching site).
// Each one exposes a CSS variable that the theme tokens in globals.css map
// to a role: headline (Anton), serif statements (Cormorant), text (Inter).

export const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-anton',
  display: 'swap'
});

export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap'
});

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

export const fontVariables = `${anton.variable} ${cormorant.variable} ${inter.variable}`;
