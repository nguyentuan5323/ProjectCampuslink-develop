import axiosInstance from '@/services/axiosInstance';
import type { GetBookListParams } from '@/types/book';

export const getBookList = (params: GetBookListParams = {}) => {
  return axiosInstance.get('/books', {
    params,
  });
};
