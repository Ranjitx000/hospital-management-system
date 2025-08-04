import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-white py-8 border-t">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between">
          {/* Left Section */}
          <div className="mb-6 md:mb-0">
            <div className="flex items-center mb-4">
              {/* Logo */}
              <div className="">
                  <img src={assets.logo} alt="" srcset="" className="w-30" />
                <span className="text-white font-bold">P</span>
              </div>
              
            </div>
            <p className="text-gray-600 text-sm max-w-xs">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
            </p>
          </div>

          {/* Middle Section */}
          <div className="mb-6 md:mb-0">
            <h2 className="text-sm font-bold text-gray-700 mb-4">COMPANY</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-gray-600 hover:text-blue-500">Home</a>
              </li>
              <li>
                <a href="/about" className="text-gray-600 hover:text-blue-500">About us</a>
              </li>
              <li>
                <a href="/contact" className="text-gray-600 hover:text-blue-500">Contact us</a>
              </li>
              <li>
                <a href="/privacy" className="text-gray-600 hover:text-blue-500">Privacy policy</a>
              </li>
            </ul>
          </div>

          {/* Right Section */}
          <div>
            <h2 className="text-sm font-bold text-gray-700 mb-4">GET IN TOUCH</h2>
            <p className="text-sm text-gray-600">
              +91-9561249096 <br />
              docter@gmail.com
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

