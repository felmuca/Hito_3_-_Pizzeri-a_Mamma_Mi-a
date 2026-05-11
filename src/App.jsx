import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Register from './components/Register';
import Login from './components/Login';
import Cart from './components/Cart';
import Footer from './components/Footer';

function App() {
  const [page, setPage] = useState('home');

  return (
    <>
      <Navbar setPage={setPage} />

      {page === 'home' && <Home />}
      {page === 'login' && <Login />}
      {page === 'register' && <Register />}
      {page === 'cart' && <Cart />}

      <Footer />
    </>
  );
}

export default App;