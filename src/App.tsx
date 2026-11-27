import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


import { Link, Outlet } from 'react-router';

function App() {
  return (
    <>
      <nav>
        <Link to={'/'}>Customers</Link>{' '}
        <Link to={'/trainings'}>Trainings</Link>
      </nav>
      <Outlet />
    </>
  );
}

export default App