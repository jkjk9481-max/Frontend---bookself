import Link from 'next/link';

export const metadata = { title: '이용 안내' };
export default function About() {
  return (
    <main>
      <Link href="/">← 책장으로</Link>
      <article className="paper">
        <h1>책장 이용 안내</h1>
        <h2>책과 기록 관리</h2>
        <p>
          책 추가를 누르고 제목, 저자, 장르를 입력하세요. 카드에서 별을 누르면 평점이 바뀌고, 읽는
          중이나 다 읽음을 누르면 독서 현황에 반영돼요.
        </p>
        <h2>내 브라우저에 저장</h2>
        <p>
          기본 책 8권은 가상 도서예요. 기본 책의 제목을 누르면 소개를 볼 수 있어요. 직접 추가한
          책은 내 브라우저에만 있어 상세 링크가 없어요. 브라우저 데이터를 지우면 내 기록도
          사라져요.
        </p>
        <h2>기본 도서 데이터</h2>
        <p>
          <a href="/api/books">전체 도서 JSON</a> · <a href="/api/books?genre=it">IT 도서 JSON</a>
        </p>
      </article>
    </main>
  );
}
