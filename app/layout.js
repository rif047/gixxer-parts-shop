// The root layout. Every page sits inside this HTML shell.
import './globals.css';

export const metadata = {
  title: 'Gixxer Parts Shop with AI Connect',
  description:
    'A small motorcycle parts shop whose chat answers on each visitor\u2019s own AI account, powered by TensorPass AI Connect.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
