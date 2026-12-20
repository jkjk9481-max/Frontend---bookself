import Link from 'next/link';

export default function Header() {
  return (
    <header>
      <nav>
        <Link className="brand" href="/">
          <svg width="31" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <path
              fill="currentColor"
              d="M1 5Q10 4 15 10V29Q8 24 1 25ZM31 5Q22 4 17 10V29Q24 24 31 25Z"
            />
            <path fill="#be733d" d="M16 0L17.5 3.5 21 5 17.5 6.5 16 10 14.5 6.5 11 5 14.5 3.5Z" />
          </svg>
          나의 책장
        </Link>
        <Link href="/">책 목록</Link>
        <Link href="/about">이용 안내</Link>
      </nav>
    </header>
  );
}
