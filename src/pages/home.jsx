import HeroSection from "../components/herosection";
import ProductCard from "../components/productcard";

const products = [
  { name: "Headphones", price: 49, image: "https://via.placeholder.com/150" },
  { name: "Watch", price: 79, image: "https://via.placeholder.com/150" },
  { name: "Shoes", price: 99, image: "https://via.placeholder.com/150" },
  { name: "Laptop", price: 499, image: "https://via.placeholder.com/150" },
];

function Home() {
  return (
    <div>
      <HeroSection />
      <h2 className="text-center text-2xl font-bold mt-10 mb-4">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-4">
        {products.map((p, index) => (
          <ProductCard key={index} {...p} />
        ))}
      </div>
    </div>
  );
}

export default Home;
