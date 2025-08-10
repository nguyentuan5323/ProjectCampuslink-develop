import React from 'react';

interface VerticalSkeletonProps {
  width?: string | number;
  height?: string | number;
  className?: string;
  rounded?: boolean;
}

const VerticalSkeleton: React.FC<VerticalSkeletonProps> = ({
  width = '200px',
  height = '300px',
  className = '',
  rounded = true,
}) => {
  return (
    <div
      className={`
        animate-pulse 
        bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 
        bg-[length:400%_100%] 
        ${rounded ? 'rounded-lg' : ''} 
        ${className}
      `}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        animation: 'shimmer 1.5s ease-in-out infinite',
      }}
    >
      <style>{`
        @keyframes shimmer {
          0% {
            background-position: -400% 0;
          }
          100% {
            background-position: 400% 0;
          }
        }
      `}</style>
    </div>
  );
};

export default VerticalSkeleton;
