import { HomeMain } from './Pages/home/HomeMain';
import { HomePage } from './Pages/home/HomePage';
import { Routes, Route } from 'react-router';
import { CheckoutPage } from './Pages/Checkout/CheckoutPages';
import { OrdersPage } from './Pages/orders/OrdersPages';
import { FailedPage } from './Pages/FailedPage';
import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ResultOfSearch } from './Pages/home/ResultOfSearche';
import './utils/mockBackend.js';

function App() {
  const [cart, setCart] = useState([]);
  const [searchWord, setSearchWord] = useState('');

  const loadCart = async () => {
    const response = await axios.get('/api/cart-items?expand=product');
    setCart(response.data);
  };

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <Routes>
     <Route
  path="/"
  element={<HomeMain cart={cart} searchWord={searchWord} setSearchWord={setSearchWord} loadCart={loadCart} />}
/>
<Route
  path="/products"
  element={<HomePage cart={cart} loadCart={loadCart} searchWord={searchWord} setSearchWord={setSearchWord} />}
/>
      <Route path="search" element={<ResultOfSearch cart={cart} loadCart={loadCart} searchWord={searchWord} setSearchWord={setSearchWord} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path="orders" element={<OrdersPage cart={cart} searchWord={searchWord} setSearchWord={setSearchWord} loadCart={loadCart} />} />
      <Route path="*" element={<FailedPage cart={cart} searchWord={searchWord} setSearchWord={setSearchWord} />} />
    </Routes>
  );
}

export default App;