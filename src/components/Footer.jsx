import React, { useState } from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  const [subsribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");
  const handleSubscribe = () => {
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div
      className="pt-10 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden"
      id="Footer"
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-start">
        <div className="w-full md:w-1/3 mb-8 md:mb-0">
          <img src={assets.logo_dark} alt="" />
          <p className="text-gray-400 mt-4 mr-2">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Unde,
            veniam, velit, optio perspiciatis quisquam explicabo dolores quae
            obcaecati corporis molestiae sunt sequi ipsum. Asperiores, omnis
            dolorem eligendi sed iure a!
          </p>
        </div>
        <div className="w-full md:w-1/3 ml-15 mb-8 md:mb-0">
          <h3 className="text-white text-lg font-bold mb-4">Company</h3>
          <ul className="text-gray-400 flex flex-col gap-2 ">
            <a href="#Header" className="hover:text-white">
              Home
            </a>
            <a href="#About" className="hover:text-white">
              About
            </a>
            <a href="#Projects" className="hover:text-white">
              Projects
            </a>
            <a href="#Testimonials" className="hover:text-white">
              Privacy Policy
            </a>
          </ul>
        </div>
        <div className="w-full md:w-1/3">
          <h3 className="text-white text-lg font-bold mb-4">
            Subscribe to our Newsletter
          </h3>
          <p className="text-gray-400 mb-4 max-w-80">
            The Latest News and Articles,and Resources sent your inbox weekly.
          </p>
          <div className="flex gap-6">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your Email"
              className="p-2 rounded bg-gray-800 text-gray-300 border border-gray-700 focus:outline-none w-full"
            />
            <button
              onClick={handleSubscribe}
              className="py-2 px-4 rounded bg-blue-500 text-white"
            >
              {subsribed ? "Subscribed" : "Subscribe"}
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 py-4 mt-10 text-center text-gray-500">
        © 2026 Built with care. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
