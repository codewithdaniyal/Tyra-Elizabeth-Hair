import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import Services from './pages/Services';
import Book from './pages/Book';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/services',
    Component: Services,
  },
  {
    path: '/book',
    Component: Book,
  },
  {
    path: '/gallery',
    Component: Gallery,
  },
  {
    path: '/contact',
    Component: Contact,
  },
  {
    path: '*',
    Component: NotFound,
  },
]);