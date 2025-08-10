import express from '@/assets/images/Express.png';
import lowPrice from '@/assets/images/lowPrice.png';
import freeship from '@/assets/images/freeship.png';
import fourStar from '@/assets/images/4star.png';

export const LIMIT_BOOK = 20;

export const LIST_FILTER_CHECKBOX = [
  {
    key: 'filter-option__now-delivery',
    image: express,
  },
  {
    key: 'filter-option__top-deal',
    image: lowPrice,
  },
  {
    image: freeship,
  },
  {
    key: 'filter-option__from-4-stars',
    image: fourStar,
  },
];
