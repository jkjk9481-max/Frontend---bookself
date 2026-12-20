import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBook } from '@/lib/books';
import books, { genres } from '@/data/books';
import Cover from '@/components/Cover';
import SavedRating from '@/components/SavedRating';

export function generateStaticParams() {
  return books.map((book) => ({ id: String(book.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = await getBook(id);
  return { title: book ? book.title : '없는 책' };
}

export default function BookDetailPage({ params }) {
  return (
    <main>
      <Link href="/">← 책장으로</Link>
      <Suspense fallback={<p>책 정보를 불러오는 중…</p>}>
        <BookDetail params={params} />
      </Suspense>
    </main>
  );
}

async function BookDetail({ params }) {
  const { id } = await params;
  const book = await getBook(id);
  if (!book) notFound();

  return (
    <article className="paper detail">
      <Cover book={book} />
      <section>
        <span className="genre">{genres[book.genre]}</span>
        <h1>{book.title}</h1>
        <p>{book.author} 지음</p>
        <SavedRating book={book} />
        <h2>책 소개</h2>
        <p>{book.description}</p>
      </section>
    </article>
  );
}
