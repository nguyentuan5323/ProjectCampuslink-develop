import React from 'react';
import clsx from 'clsx';

interface IAppContainer {
  children: React.ReactNode;
  className?: string;
}

const AppContainer: React.FC<IAppContainer> = ({ children, className }) => {
  return (
    <div className={clsx('px-[24px] w-full h-full', className)}>{children}</div>
  );
};

export default AppContainer;
