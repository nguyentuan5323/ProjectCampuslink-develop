import type { BookItem } from '@/types/book';
import React from 'react';
import Rating from './Rating';
import { useTranslation } from 'react-i18next';

interface IBookCard {
  item: BookItem;
}

const BookCard: React.FC<IBookCard> = ({ item }) => {
  const { t } = useTranslation();

  const authorName = item?.authors?.[0]?.name;
  const imageUrl = item?.images?.[0]?.thumbnail_url || '/fallback.jpg';
  const title = item?.name;
  const price = item?.current_seller?.price || 0;
  const originalPrice = item?.original_price || 0;
  const discount =
    originalPrice && price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  return (
    <div className="w-full relative rounded-md overflow-hidden p-2 shadow-md text-sm bg-white mt-[16px] flex flex-col justify-between">
      <div>
        <span className="text-xs px-1 py-[2px] bg-gray-200 rounded-sm font-medium absolute right-[8px]">
          {t('AD')}
        </span>

        <img
          src={imageUrl}
          alt={title}
          className="w-full h-[240px] mb-2 object-cover"
        />

        <div className="flex items-center gap-2 mb-1">
          <span className="text-secondary font-bold text-[15px]">
            {price.toLocaleString('vi-VN')}₫
          </span>
          {discount > 0 && (
            <span className="text-xs text-gray-500 font-medium">
              -{discount}%
            </span>
          )}
        </div>

        {authorName && (
          <div className="text-[14px] text-gray-400 font-semibold mb-[2px] line-clamp-1">
            {authorName}
          </div>
        )}

        {title && (
          <div className="text-[16px] font-medium leading-tight mb-2 line-clamp-3">
            {title}
          </div>
        )}

        <div className="flex items-center">
          <Rating
            rating={item?.rating_average || 0}
            className="h-[20px]"
            size={1}
          />
          <div className="mx-[6px] opacity-40">|</div>
          <p className="text-[14px] opacity-50">
            {t('quantity_sold', { value: item?.quantity_sold?.value || 0 })}
          </p>
        </div>
      </div>

      <div className="text-[11px] text-gray-400 border-t pt-1 mt-[40px]">
        Giao thứ 3, 01/04
      </div>
    </div>
  );
};

export default React.memo(BookCard);
