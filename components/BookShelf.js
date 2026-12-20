'use client';

import { useEffect, useState } from 'react';
import { genres } from '@/data/books';
import { readShelf, storageKey } from '@/lib/storage';
import BookForm from './BookForm';
import BookCard from './BookCard';

export default function BookShelf({ initialBooks }) {
  const [books, setBooks] = useState(initialBooks);
  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [storage, setStorage] = useState('loading');

  // 저장된 목록을 먼저 읽어야 기본 책이 기존 기록을 덮어쓰지 않는다.
  useEffect(() => {
    try {
      const saved = readShelf();
      if (saved !== null) setBooks(saved);
      setStorage('ready');
    } catch {
      setStorage('failed');
    }
  }, []);

  useEffect(() => {
    if (storage !== 'ready') return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(books));
    } catch {
      setStorage('failed');
    }
  }, [books, storage]);

  function toggleRead(id) {
    setBooks(books.map((b) => (b.id === id ? { ...b, isRead: !b.isRead } : b)));
  }

  function changeRating(id, rating) {
    setBooks(books.map((b) => (b.id === id ? { ...b, rating } : b)));
  }

  function addBook(book) {
    setBooks([book, ...books]);
    setShowForm(false);
    clearFilters();
  }

  function deleteBook(book) {
    if (window.confirm('「' + book.title + '」을 책장에서 삭제할까요?')) {
      setBooks(books.filter((b) => b.id !== book.id));
    }
  }

  function clearFilters() {
    setKeyword('');
    setGenre('all');
  }

  const finished = books.filter((book) => book.isRead).length;
  const progress = books.length ? Math.round((finished / books.length) * 100) : 0;
  const result = books.filter(
    (book) =>
      (genre === 'all' || book.genre === genre) &&
      book.title.toLowerCase().includes(keyword.trim().toLowerCase()),
  );

  return (
    <>
      <section className="summary">
        <div>
          <h1>나의 독서 현황</h1>
          <div className="numbers">
            전체 <b>{books.length}권</b> <i /> 다 읽은 책 <b>{finished}권</b>
          </div>
        </div>
        <div className="progress">
          <div>
            독서 진행률 <b>{progress}%</b>
          </div>
          <progress aria-label="독서 진행률" max="100" value={progress} />
        </div>
      </section>
      {storage === 'failed' && (
        <p role="alert">브라우저 저장소를 사용할 수 없어 변경 사항이 저장되지 않아요.</p>
      )}
      <div className="line heading">
        <h2>
          책 목록 <span aria-live="polite">{result.length}권</span>
        </h2>
        <button
          className="primary"
          aria-expanded={showForm}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '닫기' : '＋ 책 추가'}
        </button>
      </div>
      {showForm && <BookForm onAdd={addBook} onClose={() => setShowForm(false)} />}
      <div className="filters">
        <div className="tabs">
          {Object.entries({ all: '전체', ...genres }).map(([key, name]) => (
            <button key={key} aria-pressed={genre === key} onClick={() => setGenre(key)}>
              {name}
            </button>
          ))}
        </div>
        <label className="search">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l6 6" />
          </svg>
          <input
            aria-label="책 제목 검색"
            type="search"
            placeholder="책 제목 검색"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
        </label>
      </div>
      <section className="grid">
        {result.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onToggleRead={toggleRead}
            onChangeRating={changeRating}
            onDelete={deleteBook}
          />
        ))}
      </section>
      {result.length === 0 && (
        <div className="empty">
          {books.length ? (
            <>
              <p>조건에 맞는 책이 없어요.</p>
              <button onClick={clearFilters}>전체 보기</button>
            </>
          ) : (
            <p>책장이 비었어요. 책 추가를 눌러 첫 책을 등록해 보세요.</p>
          )}
        </div>
      )}
    </>
  );
}
