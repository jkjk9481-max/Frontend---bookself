export const storageKey = 'my-bookshelf-v1';

export function readShelf() {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved === null) return null;
  if (
    !Array.isArray(saved) ||
    !saved.every(
      (b) =>
        b &&
        typeof b.title === 'string' &&
        typeof b.author === 'string' &&
        Number.isInteger(b.id) &&
        typeof b.isRead === 'boolean' &&
        Number.isInteger(b.rating) &&
        b.rating >= 0 &&
        b.rating <= 5,
    )
  )
    throw new Error('저장 형식 오류');
  return saved;
}
