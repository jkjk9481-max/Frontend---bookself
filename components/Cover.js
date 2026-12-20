export default function Cover({ book }) {
  return (
    <div className={'cover art' + (book.custom ? 5 : book.id)} aria-hidden="true">
      <strong>{book.title}</strong>
      <div className="land" />
      <small>{book.author}</small>
    </div>
  );
}
