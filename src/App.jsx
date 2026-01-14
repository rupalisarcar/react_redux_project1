import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import toast, { Toaster } from 'react-hot-toast';

import Header from './pages/Header';
import './App.css';
import Home from './pages/Home';
import { Routes,Route } from 'react-router-dom';
import CartDetails from './pages/CartDetails';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<CartDetails/>}/>
      </Routes>
      <Toaster/>
    </>
  )
}

export default App
