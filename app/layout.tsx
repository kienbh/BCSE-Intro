import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Fraunces, JetBrains_Mono, Orbitron } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { LanguageProvider } from '@/lib/i18n';

// Font tự host qua next/font (12/2026): bỏ @import Google Fonts chặn render (6 họ, gồm
// Inter/Noto Sans JP không cần). Subset vietnamese cho Be Vietnam Pro / Fraunces / JetBrains Mono.
const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sans',
});
const fraunces = Fraunces({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif',
});
const jetbrains = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-mono',
});
const orbitron = Orbitron({ subsets: ['latin'], weight: ['700'], display: 'swap', variable: '--font-display' });

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#020617' };

export const metadata: Metadata = {
  title: 'BCSE — Khoa học Máy tính & Kỹ thuật | VJU',
  description: 'Chương trình Cử nhân Khoa học Máy tính & Kỹ thuật tại Đại học Việt Nhật (VJU). Đào tạo chất lượng Nhật Bản, nghiên cứu tiên tiến, cơ sở vật chất hiện đại.',
  keywords: ['BCSE', 'VJU', 'Vietnam Japan University', 'Computer Science', 'Khoa học máy tính'],
};

const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('theme') || 'dark';
    var l = localStorage.getItem('lang') || 'vi';
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.lang = l;
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnam.variable} ${fraunces.variable} ${jetbrains.variable} ${orbitron.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Umami analytics — BCSE Ops Center (sv05). Đo WAU cho GĐ0 (docs/MASTER-PLAN-2026 N0). */}
        <script
          defer
          src="https://sv05.bcse-vju.com/script.js"
          data-website-id="51db80fc-9006-4619-9899-0cde73524a33"
        />
        {/* BCSE KIT (12/2026) — widget "Báo lỗi / góp ý" chung hệ sinh thái. SV08 có footer
            riêng → data-footer="false"; nút trong Footer gọi window.BCSEKit.open(). */}
        <link rel="stylesheet" href="https://id.bcse-vju.com/kit/bcse-kit.css" />
        <script defer src="https://id.bcse-vju.com/kit/bcse-kit.js" data-app="sv08" data-footer="false" />
      </head>
      <body>
        <LanguageProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-amber-400 focus:px-4 focus:py-3 focus:font-semibold focus:text-slate-950"
          >
            Bỏ qua tới nội dung chính
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
