import React from "react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import logo from "../../assets/logo.png";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#001931] text-white py-6 mt-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-3">
      
         <div className="flex items-center space-x-2">
          <Link to={"/"} className="flex items-center space-x-2" >
          
          <img src={logo} height={45} width={45} alt="logo" className="object-contain" />
           <h1 className="text-white text-2xl font-bold">AppHub</h1>
          </Link>
        </div>

        <div className="flex gap-4 text-white">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition">
            <Facebook size={20} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition">
            <Twitter size={20} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition">
            <Instagram size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition">
            <Linkedin size={20} />
          </a>
        </div>

        {/* Right Side - Copyright */}
        <p className="text-gray-400 text-sm text-center md:text-right">
          © {new Date().getFullYear()} AppHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
