import React from "react";

function About() {
  return (
    <div className="bg-gray-50 text-gray-800 min-h-screen">
      
      {/* Core Values */}
      <section className="px-8 py-16 max-w-5xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-6">Our Core Values</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="bg-white shadow-md p-6 rounded-lg">
            <h4 className="text-xl font-semibold mb-2 text-purple-600">Integrity</h4>
            <p>We believe in honesty and transparency in everything we do.</p>
          </div>

          <div className="bg-white shadow-md p-6 rounded-lg">
            <h4 className="text-xl font-semibold mb-2 text-purple-600">Quality</h4>
            <p>We handpick products that meet our strict quality standards.</p>
          </div>

          <div className="bg-white shadow-md p-6 rounded-lg">
            <h4 className="text-xl font-semibold mb-2 text-purple-600">Customer Focus</h4>
            <p>Your satisfaction drives every decision we make.</p>
          </div>

          <div className="bg-white shadow-md p-6 rounded-lg">
            <h4 className="text-xl font-semibold mb-2 text-purple-600">Innovation</h4>
            <p>We embrace creativity to bring you modern, trendy, and reliable products.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-purple-100 py-16 px-8 text-center">
        <h3 className="text-3xl font-bold mb-8">Why Choose Us</h3>
        <ul className="list-disc list-inside text-lg text-gray-700 max-w-md mx-auto space-y-3 text-left">
          <li>✨ Affordable prices for all budgets</li>
          <li>⚡ Fast and reliable delivery</li>
          <li>💬 24/7 friendly customer support</li>
          <li>🛍️ High-quality and trusted products</li>
          <li>📦 Easy returns and secure payment options</li>
        </ul>
      </section>
    </div>
  );
}

export default About;
