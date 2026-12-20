import books from '@/data/books';

export async function GET(request) {
  const genre = request.nextUrl.searchParams.get('genre');
  return Response.json(genre ? books.filter((book) => book.genre === genre) : books);
}
