import { useState } from 'react';
import { genres } from '@/data/books';

export default function BookForm({ onAdd, onClose }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('novel');

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !author.trim()) return;
    onAdd({
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      genre,
      rating: 0,
      isRead: false,
      custom: true,
    });
  }

  return (
    <form className="addForm" onSubmit={handleSubmit}>
      <label>
        제목
        <input
          autoFocus
          required
          maxLength={70}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </label>
      <label>
        저자
        <input
          required
          maxLength={35}
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
        />
      </label>
      <label>
        장르
        <select value={genre} onChange={(event) => setGenre(event.target.value)}>
          {Object.entries(genres).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <button type="button" onClick={onClose}>
        취소
      </button>
      <button className="primary" disabled={!title.trim() || !author.trim()}>
        등록
      </button>
    </form>
  );
}
