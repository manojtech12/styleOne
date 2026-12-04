import Accessories from './accesory.jsx';
import './App.css';
import ShopItems from './shop.jsx';
import Nav from './nav.jsx';
import About from './about.jsx';
import ProductDetails from './productdetails.jsx';
import Shop from './carosel.jsx';
import Signup from './signup.jsx';
import Login from './Login.jsx';
import Cart from './cart.jsx';
import Contact from "./contact.jsx";

import { CartProvider } from './cartcontext';
import { AuthProvider } from './AuthContext.jsx';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Nav />

          <Routes>
            <Route
              path="/"
              element={
                <main>
                  <Shop />
                  <ShopItems />
                  <Accessories />
                </main>
              }
            />

            <Route path="/about" element={<About />} />

            <Route path="/shop" element={<ShopItems />} />

             <Route path="/contact" element={<Contact />} />

            <Route path="/cart" element={<Cart />} />

            <Route path="/product/:id" element={<ProductDetails />} />

            <Route path="/signup" element={<Signup />} />

            <Route path="/login" element={<Login />} />

          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;