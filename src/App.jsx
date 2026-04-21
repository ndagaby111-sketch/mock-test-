import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './Components/NavBar'
import Home from './Pages/Home'
import ProductList from './Pages/ProductList'
import Cart from './Pages/Cart'
import Checkout from './Pages/Checkout'   // ✅ ADD THIS


import CartContextProvider from './context/CartContext'

function App() {
  return (
    <CartContextProvider>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />  {/* ✅ works now */}
       
      </Routes>

    </CartContextProvider>
  )
}

export default App