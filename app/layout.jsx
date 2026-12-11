import './globals.css';

export const metadata = {
  title: 'CVPro Mozambique — Criador de Currículos',
  description: 'Cria currículos e cartas de apresentação profissionais, gratuitamente e sem registo.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
