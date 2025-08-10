import { getBookList } from '@/api/book';
import { LIMIT_BOOK, LIST_FILTER_CHECKBOX } from '@/constants/book';
import type { BookItem } from '@/types/book';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import BookList from './BookList';
import ItemFilterCheckBox from './ItemFilterCheckBox';
import SortBy from './SortBy';

const AllProducts: React.FC = () => {
  const { t } = useTranslation();
  const [listBook, setListBook] = useState<BookItem[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const hasMore = useRef<boolean>(true);
  const isInitialized = useRef<boolean>(false);
  const throttleRef = useRef<NodeJS.Timeout | null>(null);

  const fetchBooks = async (_page: number) => {
    if (loading) return;

    try {
      setLoading(true);
      const res = await getBookList({ _limit: LIMIT_BOOK, _page });
      const books = res.data;

      if (_page === 1) {
        setListBook(books);
      } else {
        setListBook((prev) => [...prev, ...books]);
      }

      hasMore.current = books.length >= LIMIT_BOOK;

      if (books.length > 0) {
        setPage(_page + 1);
      }
    } catch (error) {
      console.error('Failed to fetch books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleScroll = useCallback(() => {
    if (throttleRef.current) {
      clearTimeout(throttleRef.current);
    }

    throttleRef.current = setTimeout(() => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.offsetHeight;

      if (
        scrollTop + windowHeight + 50 >= docHeight &&
        !loading &&
        hasMore.current
      ) {
        fetchBooks(page);
      }
    }, 100);
  }, [loading, page]);

  useEffect(() => {
    if (!isInitialized.current) {
      fetchBooks(1);
      isInitialized.current = true;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (throttleRef.current) {
        clearTimeout(throttleRef.current);
      }
    };
  }, [handleScroll]);

  return (
    <div>
      <div className="px-[16px] py-[18px] flex flex-col bg-white rounded-[8px] shadow-md">
        <h1 className="text-[16px] font-[600]">
          {t('common-title__all-product')}
        </h1>

        <div className="mt-[22px] flex  gap-[12px] flex-row">
          {LIST_FILTER_CHECKBOX.map((key, index) => (
            <div key={index} className="flex ">
              <ItemFilterCheckBox labelKey={key} />
              {(index < LIST_FILTER_CHECKBOX.length - 1 || index == 0) && (
                <div className="w-[1px] h-full  bg-gray-300 mx-[16px]"></div>
              )}
            </div>
          ))}
        </div>

        <SortBy />
      </div>
      <BookList listBook={listBook} isLoading={loading} />
    </div>
  );
};

export default React.memo(AllProducts);
