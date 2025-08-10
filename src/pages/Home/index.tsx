import AppContainer from '@/components/AppContainer';
import React from 'react';
import AllProducts from './components/AllProducts';

const Home: React.FC = () => {
  return (
    <AppContainer>
      <AllProducts />
    </AppContainer>
  );
};

export default React.memo(Home);
