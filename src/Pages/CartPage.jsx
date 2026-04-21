import React, { useContext } from 'react'
import { CartContext } from '../Context/CartContext.jsx'

function CartPage() {

  const { cart, removeFromCart, increaseQty, decreaseQty, totalPrice } = useContext(CartContext)

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h2 className="text-3xl font-bold text-center mb-8">
        🛒 Your Cart
      </h2>

      {cart.length === 0 ? (
        <p className="text-center text-gray-500">Cart is empty</p>
      ) : (

        <div className="max-w-4xl mx-auto space-y-4">

          {cart.map(item => (

            <div key={item.id}
              className="bg-white rounded-xl shadow-md p-4 flex justify-between items-center">

              {/* Left */}
              <div className="flex items-center gap-4">

                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-20 h-20 rounded-lg object-cover"
                />

                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-gray-600">₹{item.price}</p>

                  <div className="flex items-center gap-2 mt-2">

                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-2 bg-gray-200 rounded"
                    >-</button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-2 bg-gray-200 rounded"
                    >+</button>

                  </div>

                  <p className="text-sm mt-1">
                    Subtotal: <span className="font-bold">₹{item.price * item.quantity}</span>
                  </p>
                </div>

              </div>

              {/* Right */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Remove
              </button>

            </div>

          ))}

          {/* Total */}
          <div className="text-right text-xl font-bold mt-6">
            Total: ₹{totalPrice}
          </div>

        </div>

      )}

    </div>
  )
}

export default CartPage