import React from "react";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;
    console.log({ name, email, message });
    alert("Feedback submitted!");
  };

  return (
    <div className="flex-grow flex flex-col justify-center px-8 py-10 min-h-[calc(100vh-64px)]">
      <h2 className="text-3xl font-bold mb-4 text-center">Contact Us</h2>
      <p className="text-center mb-4 text-gray-700">
        Email: info@SparkTechShop.com | Phone: +250 123 456 789 | Address: Kigali, Rwanda
      </p>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4 w-full">
        <input
          name="name"
          placeholder="Name"
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          name="message"
          placeholder="Message"
          className="w-full border p-2 rounded"
          required
        />
        <button className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-800 w-full">
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;
