import React, { useEffect, useState, useContext } from 'react'
import { CartContext } from '../Context/CartContext.jsx'

function ProductList() {

  const [products, setProducts] = useState([])
  const { addToCart } = useContext(CartContext)

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products))
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h2 className="text-3xl font-bold text-center mb-8">
        🛍 Product List
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.map((product) => (

          <div key={product.id} 
               className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300">

            <img 
              src={product.thumbnail} 
              alt={product.title}
              className="w-full h-40 object-cover rounded-md"
            />

            <h3 className="mt-3 font-semibold text-lg">
              {product.title}
            </h3>

            <p className="text-green-600 font-bold">
              ₹{product.price}
            </p>

            <button 
              onClick={() => addToCart(product)}
              className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>
  )
}

export default ProductList