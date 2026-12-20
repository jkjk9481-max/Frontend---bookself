import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: { default: '나의 책장', template: '%s | 나의 책장' },
  description: '책을 모으고 읽은 책과 별점을 기록하는 개인 책장입니다.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
