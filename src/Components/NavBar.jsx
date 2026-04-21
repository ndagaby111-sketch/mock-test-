import React from "react";
import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-black text-white">
      
      <h2 className="text-xl font-bold text-cyan-400">
        MyShop
      </h2>

      <div className="flex gap-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-cyan-400 border-b-2 border-cyan-400" : "hover:text-cyan-400"
          }
        >
          Home
        </NavLink>


        <NavLink to="/cart" className="hover:text-cyan-400">
          Cart
        </NavLink>

        <NavLink to="/checkout" className="hover:text-cyan-400">
          Checkout
        </NavLink>
      </div>
    </nav>
  );
}

export default NavBar;