import React from 'react';
import BookCard from './BookCard';
import type { BookItem } from '@/types/book';
import VerticalSkeleton from '@/components/Skeleton';

interface IBookList {
  listBook: BookItem[];
  isLoading: boolean;
}

const BookList: React.FC<IBookList> = ({ listBook, isLoading }) => {
  const data = isLoading ? [...listBook, 1, 2, 3] : listBook;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3  lg:grid-cols-5 2xl:grid-cols-6 3xl:grid-cols-9 gap-4">
      {data.map((item) => {
        if (typeof item === 'number')
          return <VerticalSkeleton key={item} className="m-[16px]" />;
        return <BookCard key={(item as BookItem).id} item={item as BookItem} />;
      })}
    </div>
  );
};

export default BookList;
