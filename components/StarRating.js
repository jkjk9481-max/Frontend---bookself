export default function StarRating({ book, onChangeRating }) {
  return (
    <div className="stars" role="group" aria-label={book.title + ' 별점'}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          className={star <= book.rating ? 'gold' : ''}
          aria-label={star + '점'}
          aria-pressed={star === book.rating}
          onClick={() => onChangeRating(book.id, star)}
        >
          ★
        </button>
      ))}
    </div>
  );
}
