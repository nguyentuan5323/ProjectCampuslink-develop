import { createBrowserRouter } from 'react-router';
import App from '../App';
import About from '../pages/About';
import Home from '../pages/Home';
import Checkout from '@/pages/Checkout';

const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: Home },
      { path: 'about', Component: About },
      { path: 'checkout', Component: Checkout },
    ],
  },
]);

export default router;
