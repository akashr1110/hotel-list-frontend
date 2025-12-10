import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        <div>
          <h2 className="text-xl font-bold">TravelStay</h2>
          <p className="mt-2 text-sm">
            © {new Date().getFullYear()} Copyright:
            <br />
            stay.com
          </p>

        
        </div>

        <div>
          <h3 className="font-semibold mb-3">STORE</h3>
          <ul className="space-y-1">
            <li>About us</li>
            <li>Find store</li>
            <li>Categories</li>
            <li>Blogs</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">INFORMATION</h3>
          <ul className="space-y-1">
            <li>Help center</li>
            <li>Money refund</li>
            <li>Refunds</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">NEWSLETTER</h3>
          <p className="text-sm mb-3">
            Stay in touch with latest updates <br />
            about our Hotels
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Email"
              className="p-2 rounded-l-md text-black flex-1 bg-white"
            />
            <button className="text-black bg-white px-4 py-2 rounded-r-md">JOIN</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
