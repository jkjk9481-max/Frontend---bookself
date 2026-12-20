import Link from 'next/link';
import { genres } from '@/data/books';
import StarRating from './StarRating';
import Cover from './Cover';

export default function BookCard({ book, onToggleRead, onChangeRating, onDelete }) {
  return (
    <article className="card">
      <Cover book={book} />
      <div className="info">
        <div className="line">
          <span className="genre">{genres[book.genre]}</span>
          {book.custom && <small>내가 추가</small>}
          <button
            className="delete"
            aria-label={book.title + ' 삭제'}
            title="삭제"
            onClick={() => onDelete(book)}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M3 5h14M7 5V2h6v3M5 5l1 13h8l1-13M8.5 8v7m3-7v7" />
            </svg>
          </button>
        </div>
        <h3>{book.custom ? book.title : <Link href={'/books/' + book.id}>{book.title}</Link>}</h3>
        <span className="author">{book.author}</span>
        <StarRating book={book} onChangeRating={onChangeRating} />
        <button
          className={book.isRead ? 'status done' : 'status'}
          aria-pressed={book.isRead}
          onClick={() => onToggleRead(book.id)}
        >
          {book.isRead ? '✓ 다 읽음' : '◷ 읽는 중'}
        </button>
      </div>
    </article>
  );
}
