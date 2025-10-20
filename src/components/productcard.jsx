import React from "react";
function ProductCard({ image, name, price }) {
  const handleAddToCart = () => {
    console.log(`Added ${name} to cart`);
    alert(`Added ${name} to cart`);
  };

  return (
    <div className="border p-4 rounded shadow hover:shadow-lg text-center">
      <img src={image} alt={name} className="w-full h-40 object-cover rounded" />
      <h3 className="font-semibold mt-2">{name}</h3>
      <p className="text-puple-600 font-bold">${price}</p>
      <button
        onClick={handleAddToCart}
        className="mt-2 bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-800"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
