import React from "react";
import { Facebook, Linkedin, Twitter, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-10 px-6 md:px-20">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto border-b border-gray-800 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          
          {/* CS — Ticket System */}
          <div>
            <h2 className="text-white text-lg font-semibold">CS — Ticket System</h2>
            <p className="mt-4 text-sm leading-6">
             Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-medium mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Our Mission</a></li>
              <li><a href="#" className="hover:text-white">Contact Saled</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-medium mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Products & Services</a></li>
              <li><a href="#" className="hover:text-white">Customer Stories</a></li>
              <li><a href="#" className="hover:text-white">Download Apps</a></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-white font-medium mb-4">Information</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white">Join Us</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-white font-medium mb-4">Social Links</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Twitter className="w-4 h-4 text-white" />
                <a href="#" className="hover:text-white">@CS — Ticket System</a>
              </li>
              <li className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-white" />
                <a href="#" className="hover:text-white">@CS — Ticket System</a>
              </li>
              <li className="flex items-center gap-2">
                <Facebook className="w-4 h-4 text-white" />
                <a href="#" className="hover:text-white">@CS — Ticket System</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-white" />
                <a href="mailto:support@cst.com" className="hover:text-white">support@cst.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto mt-6 text-center text-sm text-gray-500">
        © 2025 CS — Ticket System. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
