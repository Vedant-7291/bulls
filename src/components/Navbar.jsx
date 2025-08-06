import React from "react";
import { NavLink } from "react-router-dom";
import logo2 from "../assets/images/logo2.png";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Navbar = () => {
  return (
    <header className="bg-[#a33005] text-white shadow-md" style={{ minHeight: '100px' }}>
      <nav className="max-w-7xl mx-auto w-full flex items-center justify-between px-4 h-full">
        
       
        <div className="flex items-center pr-8 relative" style={{ height: '100px' }}>
          <img 
            src={logo2} 
            alt="Logo" 
            style={{ 
              height: '80px',
              width: 'auto',
              maxWidth: 'none',
              minWidth: '200px',
              objectFit: 'contain'
            }}
          />
       
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 rotate-[20deg] w-[3px] h-16 bg-white opacity-100" />
        </div>

       
        <div className="flex space-x-6 relative px-6 text-base font-semibold items-center h-full">
          {["Home", "About", "Contact", "Blog", "Gallery", "Team"].map((item) => (
            <NavLink
              key={item}
              to={`/${item.toLowerCase()}`}
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-white pb-1 transition"
                  : "hover:text-gray-200 transition"
              }
            >
              {item}
            </NavLink>
          ))}

          
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 rotate-[20deg] w-[3px] h-16 bg-white opacity-100" />
        </div>

      
        <div className="flex space-x-4 pl-6 text-xl items-center h-full">
          <a href="#" className="hover:text-gray-300">
            <i className="fab fa-facebook-f" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <i className="fab fa-instagram" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <i className="fab fa-x-twitter" />
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;