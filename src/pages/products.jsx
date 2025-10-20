import ProductCard from "../components/productcard";

const allProducts = [
  { name: "Phone", price: 299, image: "https://via.placeholder.com/150" },
  { name: "T-Shirt", price: 25, image: "https://via.placeholder.com/150" },
  { name: "Bag", price: 39, image: "https://via.placeholder.com/150" },
  { name: "Sneakers", price: 89, image: "https://via.placeholder.com/150" },
  { name: "Smart Watch", price: 129, image: "https://via.placeholder.com/150" },
  { name: "Camera", price: 249, image: "https://via.placeholder.com/150" },
];

function Products() {
  return (
    <div className="px-6 mt-6">
      <h2 className="text-2xl font-bold text-center mb-6 text-purple-700">All Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {allProducts.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
    </div>
  );
}

export default Products;
