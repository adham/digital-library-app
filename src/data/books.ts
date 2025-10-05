import { Book } from '@/types/book';

export const mockBooks: Book[] = [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "978-0-06-112008-4",
    publicationYear: 1960,
    genre: "Fiction",
    description: "A gripping, heart-wrenching, and wholly remarkable tale of coming-of-age in a South poisoned by virulent prejudice, it views a world of great beauty and savage inequities through the eyes of a young girl.",
    isAvailable: true,
    rating: 4.3
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    isbn: "978-0-452-28423-4",
    publicationYear: 1949,
    genre: "Dystopian Fiction",
    description: "A dystopian social science fiction novel that follows the life of Winston Smith, a low ranking member of 'the Party', who is frustrated by the omnipresent eyes of the party.",
    isAvailable: false,
    rating: 4.2
  },
  {
    id: 3,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    isbn: "978-0-14-143951-8",
    publicationYear: 1813,
    genre: "Romance",
    description: "A romantic novel that follows the character development of Elizabeth Bennet, the dynamic protagonist who learns about the repercussions of hasty judgments.",
    isAvailable: true,
    rating: 4.0
  },
  {
    id: 4,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "978-0-7432-7356-5",
    publicationYear: 1925,
    genre: "Classic Literature",
    description: "A classic novel set in the summer of 1922 that tells the story of a young and mysterious millionaire, his quixotic passion and obsession for a beautiful former debutante.",
    isAvailable: true,
    rating: 3.9
  },
  {
    id: 5,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    isbn: "978-0-316-76948-0",
    publicationYear: 1951,
    genre: "Coming-of-age Fiction",
    description: "A controversial novel originally published for adults, it has since become popular with adolescent readers for its themes of teenage angst and alienation.",
    isAvailable: false,
    rating: 3.8
  },
  {
    id: 6,
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    isbn: "978-0-7475-3269-9",
    publicationYear: 1997,
    genre: "Fantasy",
    description: "The first novel in the Harry Potter series, it follows Harry Potter, a young wizard who discovers his magical heritage on his eleventh birthday.",
    isAvailable: true,
    rating: 4.7
  },
  {
    id: 7,
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    isbn: "978-0-618-00222-1",
    publicationYear: 1954,
    genre: "Fantasy",
    description: "An epic high-fantasy novel that follows the quest to destroy the One Ring and defeat the Dark Lord Sauron.",
    isAvailable: true,
    rating: 4.5
  },
  {
    id: 8,
    title: "Dune",
    author: "Frank Herbert",
    isbn: "978-0-441-17271-9",
    publicationYear: 1965,
    genre: "Science Fiction",
    description: "A science fiction novel set in the distant future amidst a feudal interstellar society in which various noble houses control planetary fiefs.",
    isAvailable: false,
    rating: 4.1
  }
];

export const getBookById = (id: number): Book | undefined => {
  return mockBooks.find(book => book.id === id);
};

export const getAvailableBooks = (): Book[] => {
  return mockBooks.filter(book => book.isAvailable);
};

export const searchBooks = (query: string): Book[] => {
  const lowercaseQuery = query.toLowerCase();
  return mockBooks.filter(book => 
    book.title.toLowerCase().includes(lowercaseQuery) ||
    book.author.toLowerCase().includes(lowercaseQuery) ||
    book.genre.toLowerCase().includes(lowercaseQuery)
  );
};