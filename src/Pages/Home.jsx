import React, { useEffect, useState } from 'react'
import ProductCard from '../Components/ProductCard'

function Home() {


  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products))
  }, [])

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero Section */}
      <div className="bg-linear-to-r from-blue-500 to-cyan-400 text-white text-center py-12">
        <h1 className="text-3xl md:text-4xl font-bold">
          Welcome to MiniShop 🛍
        </h1>
        <p className="mt-2 text-lg">
          Best deals on amazing products
        </p>
      </div>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

        </div>

      </div>

    </div>
  )
}

export default Home