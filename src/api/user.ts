import axiosInstance from '@/services/axiosInstance';

export const getUserProfile = () => {
  return axiosInstance.get('/user/profile');
};

export const updateUserProfile = () => {
  return axiosInstance.put('/user/profile');
};
