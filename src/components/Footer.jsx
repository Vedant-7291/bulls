import React from "react";
import logo2 from "../assets/images/logo2.png";
import mbanner from "../assets/images/mbanner.png";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Footer = () => {
  return (
    <footer
      className="relative text-white mt-16"
      style={{
        backgroundImage: `url(${mbanner})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      
      <div className="absolute inset-0 bg-orange-700 bg-opacity-80"></div>

     
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
        
       
        <div>
          <img 
            src={logo2} 
            alt="Logo" 
            className="mb-4"
            style={{ width: '220px', height: 'auto' }}
          />
          <p className="text-sm text-white mb-6">
            Moradabad Bulls is a premier volleyball team committed to excellence, teamwork, and passion for the game. Join our journey!
          </p>
          <div className="flex space-x-4 text-xl">
            <a href="#"><i className="fab fa-facebook-f hover:text-gray-200"></i></a>
            <a href="#"><i className="fab fa-instagram hover:text-gray-200"></i></a>
            <a href="#"><i className="fab fa-x-twitter hover:text-gray-200"></i></a>
            <a href="#"><i className="fab fa-youtube hover:text-gray-200"></i></a>
          </div>
        </div>

    
        <div>
          <h3 className="text-2xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:underline hover:text-gray-200">Home</a></li>
            <li><a href="/about" className="hover:underline hover:text-gray-200">About</a></li>
            <li><a href="/contact" className="hover:underline hover:text-gray-200">Contact</a></li>
            <li><a href="/blog" className="hover:underline hover:text-gray-200">Blog</a></li>
          </ul>
        </div>

      
        <div>
          <h3 className="text-2xl font-bold mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <i className="fas fa-map-marker-alt mt-1" />
              <span>123 Stadium Road, Moradabad, Uttar Pradesh, India</span>
            </li>
            <li className="flex items-start gap-2">
              <i className="fas fa-phone-alt mt-1" />
              <span>+91 9876543210</span>
            </li>
            <li className="flex items-start gap-2">
              <i className="fas fa-envelope mt-1" />
              <span>info@moradabadbulls.in</span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;