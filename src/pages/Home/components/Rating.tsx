import clsx from 'clsx';
import React, { useMemo } from 'react';

interface IRating {
  rating: number;
  className?: string;
  size: number;
}

const Rating: React.FC<IRating> = ({ rating, className, size }) => {
  const classSizeRating = useMemo(() => {
    switch (size) {
      case 1:
        return 'w-3 h-3';
      case 2:
        return 'w-4 h-4';
      case 3:
        return 'w-5 h-5';
      case 4:
        return 'w-6 h-6';
      case 5:
        return 'w-7 h-7';
      default:
        return 'w-4 h-4';
    }
  }, [size]);

  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <div
          key={star}
          className={clsx(
            'mask mask-star-2 mr-0.5',
            classSizeRating,
            star <= Math.round(rating) ? 'bg-orange-400' : 'bg-gray-300',
            className,
          )}
        />
      ))}
    </div>
  );
};

export default Rating;
