'use client';

import { useParams, useRouter } from 'next/navigation';
import { getBookById } from '@/data/books';
import { Book } from '@/types/book';

export default function BookDetails() {
  const params = useParams();
  const router = useRouter();
  const bookId = parseInt(params.id as string);
  const book: Book | undefined = getBookById(bookId);

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Book Not Found</h1>
            <p className="text-gray-600 mb-8">The book you&apos;re looking for doesn&apos;t exist.</p>
            <button
              onClick={() => router.back()}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Library
          </button>
        </div>

        {/* Book Details */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Book Cover Placeholder */}
              <div className="lg:col-span-1">
                <div className="aspect-[3/4] bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <p className="text-sm">Book Cover</p>
                  </div>
                </div>
              </div>

              {/* Book Information */}
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  {/* Title and Author */}
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{book.title}</h1>
                    <p className="text-xl text-gray-600">by {book.author}</p>
                  </div>

                  {/* Availability Status */}
                  <div>
                    <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
                      book.isAvailable 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {book.isAvailable ? '✓ Available' : '✗ Currently Borrowed'}
                    </span>
                  </div>

                  {/* Rating */}
                  {book.rating && (
                    <div className="flex items-center">
                      <span className="text-yellow-400 text-xl mr-2">★</span>
                      <span className="text-lg font-semibold text-gray-700">{book.rating}</span>
                      <span className="text-gray-500 ml-2">/ 5.0</span>
                    </div>
                  )}

                  {/* Book Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Genre</h3>
                      <p className="mt-1 text-lg text-gray-900">{book.genre}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Publication Year</h3>
                      <p className="mt-1 text-lg text-gray-900">{book.publicationYear}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">ISBN</h3>
                      <p className="mt-1 text-lg text-gray-900 font-mono">{book.isbn}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">Description</h3>
                    <p className="text-gray-700 leading-relaxed">{book.description}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-6">
                    {book.isAvailable ? (
                      <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                        Borrow Book
                      </button>
                    ) : (
                      <button disabled className="bg-gray-300 text-gray-500 px-8 py-3 rounded-lg cursor-not-allowed font-medium">
                        Currently Unavailable
                      </button>
                    )}
                    <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                      Add to Wishlist
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}