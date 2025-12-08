import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="bg-purple-100 text-center py-16 px-4 sm:py-20 sm:px-6">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4">Welcome to MyShop</h2>
      <p className="text-gray-700 mb-6 text-sm sm:text-base">
        Find the best deals on electronics, fashion, and more!
      </p>

      <Link
        to="/products"
        className="inline-block bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-800 mb-8"
      >
        Shop Now
      </Link>

      <h3 className="text-xl sm:text-3xl font-bold mb-6">Why Shop With Us?</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="p-4 sm:p-6 bg-purple-50 rounded shadow hover:shadow-lg transition">
          <h4 className="font-semibold text-lg mb-2">Fast Delivery</h4>
          <p className="text-gray-600 text-sm sm:text-base">
            Get your orders delivered in record time.
          </p>
        </div>
        <div className="p-4 sm:p-6 bg-purple-50 rounded shadow hover:shadow-lg transition">
          <h4 className="font-semibold text-lg mb-2">Best Prices</h4>
          <p className="text-gray-600 text-sm sm:text-base">
            Affordable products without compromising quality.
          </p>
        </div>
        <div className="p-4 sm:p-6 bg-purple-50 rounded shadow hover:shadow-lg transition">
          <h4 className="font-semibold text-lg mb-2">24/7 Support</h4>
          <p className="text-gray-600 text-sm sm:text-base">
            Our team is always here to help you.
          </p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
