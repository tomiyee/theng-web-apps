import { createBrowserRouter } from 'react-router-dom';
import ErrorPage from '../views/ErrorPage/ErrorPage';
import { MainLayout } from './MainLayout';
import { BASE_URL } from '../constants';
import {
  FareSharePage,
  FoxGamePage,
  LandingPage,
  NumPadTrainerPage,
  RicePurityPage,
} from './pages';

export const router = createBrowserRouter([
  {
    path: BASE_URL,
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: '',
        element: <LandingPage />,
      },
      {
        path: 'fare-share',
        element: <FareSharePage />,
      },
      {
        path: 'num-pad-trainer',
        element: <NumPadTrainerPage />,
      },
      {
        path: 'rice-purity-test',
        element: <RicePurityPage />,
      },
      {
        path: 'fox-game',
        element: <FoxGamePage />,
      },
    ],
  },
]);
