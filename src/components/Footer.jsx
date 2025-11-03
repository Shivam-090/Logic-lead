import React from "react";
import { InstagramIcon, TwitterIcon, LinkedinIcon, FacebookIcon } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 sm:grid-cols-2 gap-10">
       
        <div>
          <h2 className="text-white text-2xl font-bold mb-4">LogicLead</h2>
          <p className="text-gray-400 text-sm">
            Smart, fast, and secure FASTag recharge platform made for
            convenience. Simplify your toll payments with LogicLead.
          </p>
        </div>

        
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#home" className="hover:text-indigo-400 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-indigo-400 transition">
                About
              </a>
            </li>
            <li>
              <a href="#features" className="hover:text-indigo-400 transition">
                Features
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-indigo-400 transition">
                FAQ
              </a>
            </li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: support@logiclead.com</li>
            <li>Phone: +91 ##### #####</li>
            <li>Address: Bengaluru, India</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-indigo-400 transition">
              <FacebookIcon size={20} />
            </a>
            <a href="#" className="hover:text-indigo-400 transition">
              <InstagramIcon size={20} />
            </a>
            <a href="#" className="hover:text-indigo-400 transition">
              <TwitterIcon size={20} />
            </a>
            <a href="#" className="hover:text-indigo-400 transition">
              <LinkedinIcon size={20} />
            </a>
          </div>
        </div>
      </div>

      
      <div className="mt-12 border-t border-gray-700 text-center pt-6 text-sm text-gray-500">
         {new Date().getFullYear()} LogicLead. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
