import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 shadow-md z-50 bg-purple-300 text-purple-800 font-bold p-4 flex justify-between items-center">
      <h1 className="text-xl font-extrabold">SparkTech Shop</h1>
      <ul className="flex gap-6">
        <li className="hover:text-gray-600"><Link to="/">Home</Link></li>
        <li className="hover:text-gray-600"><Link to="/products">Products</Link></li>
        <li className="hover:text-gray-600"><Link to="/about">About</Link></li>
        <li className="hover:text-gray-600"><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
