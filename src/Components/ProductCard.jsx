import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext)

  return (
    <Link to={`/product/${product.id}`}>

      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden cursor-pointer">

        {/* Image */}
        <div className="h-40 bg-gray-100 flex items-center justify-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full object-contain p-3"
          />
        </div>

        {/* Content */}
        <div className="p-4">

          <h3 className="font-semibold text-gray-800 line-clamp-2">
            {product.title}
          </h3>

          <p className="text-green-600 font-bold mt-2">
            ₹{product.price}
          </p>

          {/* Button */}
          <button
            onClick={(e) => {
              e.preventDefault()   // 🚨 prevent link navigation
              addToCart(product)
            }}
            className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
          >
            Add to Cart
          </button>

        </div>

      </div>

    </Link>
  )
}

export default ProductCard