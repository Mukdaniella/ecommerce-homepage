import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="bg-purple-100 text-center py-20">
      <h2 className="text-3xl font-bold mb-4">Welcome to MyShop</h2>
      <p className="text-gray-700 mb-6">
        Find the best deals on electronics, fashion, and more!
      </p>

      <Link
        to="/products"
        className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-800"
      >
        Shop Now
      </Link>
    </section>
  );
}

export default HeroSection;
