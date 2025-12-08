import React from "react";
import ProductCard from "../components/productcard";
import hep from "../assets/images/hep.jpg";
import watch from "../assets/images/watch.jpg"
import powe from "../assets/images/powe.jpg"
import laptop from "../assets/images/laptop.jpg"
import mouse from "../assets/images/mouse.jpg"
import ipho from "../assets/images/ipho.jpg"
import tablet from "../assets/images/tablet.jpg"
import spea from "../assets/images/spea.jpg"

const products = [
  { name: "Headphones", price: 49, image:hep },
  { name: "Watch", price: 79, image: watch },
  { name: "PowerBank", price: 99, image:powe },
  { name: "Laptop", price: 499, image: laptop},
  { name: "Mouse", price: 40, image:mouse},
  { name: "Iphone", price: 490, image: ipho},
  { name: "Speaker", price: 70, image: spea},
  { name: "Tablet", price: 100, image: tablet},
];

function Products() {
  return (
    <div className="px-6 ">
      <h2 className="text-2xl font-bold text-center mb-6 text-purple-700">All Products</h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
    </div>
  );
}

export default Products;
