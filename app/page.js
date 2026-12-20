import { getBooks } from '@/lib/books';
import BookShelf from '@/components/BookShelf';

export default async function Home() {
  const books = await getBooks();
  return (
    <main>
      <BookShelf initialBooks={books} />
    </main>
  );
}
