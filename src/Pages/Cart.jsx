import React, { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext'
import { Link, useNavigate } from 'react-router-dom'

function Cart() {

  const { cart, removeFromCart, increaseQty, decreaseQty, totalPrice } = useContext(CartContext)
  const [discount, setDiscount] = useState(0)
  const navigate = useNavigate()

  // Apply simple coupon
  const applyCoupon = () => {
    if (totalPrice > 500) {
      setDiscount(50)
    } else {
      setDiscount(0)
      alert("Coupon valid only above ₹500")
    }
  }

  const finalTotal = totalPrice - discount

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        🛒 Your Cart
      </h1>

      {cart.length === 0 ? (
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>

          <Link 
            to="/products"
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

          {/* LEFT: Cart Items */}
          <div className="md:col-span-2 space-y-4">

            {cart.map(item => (
              <div key={item.id}
                className="bg-white p-4 rounded-xl shadow flex justify-between items-center">

                <div className="flex gap-4 items-center">

                  <img
                    src={item.thumbnail}
                    className="w-20 h-20 object-cover rounded"
                  />

                  <div>
                    <h2 className="font-semibold">{item.title}</h2>
                    <p>₹{item.price}</p>

                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => decreaseQty(item.id)} className="px-2 bg-gray-200 rounded">-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQty(item.id)} className="px-2 bg-gray-200 rounded">+</button>
                    </div>

                    <p className="text-sm">
                      Subtotal: ₹{item.price * item.quantity}
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>

              </div>
            ))}

          </div>

          {/* RIGHT: Summary */}
          <div className="bg-white p-6 rounded-xl shadow h-fit">

            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            <p className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </p>

            <p className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>-₹{discount}</span>
            </p>

            <hr className="my-3" />

            <p className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{finalTotal}</span>
            </p>

            {/* Coupon */}
            <button
              onClick={applyCoupon}
              className="w-full mt-4 bg-yellow-400 py-2 rounded hover:bg-yellow-500"
            >
              Apply Coupon
            </button>

            {/* Checkout */}
            <button
              onClick={() => navigate('/checkout')}
              className="w-full mt-3 bg-green-500 text-white py-2 rounded hover:bg-green-600"
            >
              Proceed to Checkout
            </button>

            {/* Continue */}
            <Link
              to="/products"
              className="block text-center mt-3 text-blue-500 hover:underline"
            >
              Continue Shopping
            </Link>

          </div>

        </div>
      )}

    </div>
  )
}

export default Cart