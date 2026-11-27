import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { createBrowserRouter } from 'react-router';
import CustomerList from './CustomerList';
import TrainingList from './TrainingList';
import { RouterProvider } from 'react-router';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <CustomerList />,
        index: true,
        // default page 
      },
      {
        path: 'trainings',
        element: <TrainingList />,
        //relative path 
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
); 
//as discussed in https://haagahelia.github.io/frontendprogramming/docs/3rdpartycomponents/router 
