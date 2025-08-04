
import React, { useState } from 'react';
import { assets } from '../assets/assets';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [token, setToken] = useState(true);

  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400">
      {/* Logo */}
      <img className="w-20 cursor-pointer" src={assets.logo} alt="Logo" onClick={() => navigate('/')} />

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-start gap-5 font-medium">
        <NavLink to="/">
          <li className="py-1">Home</li>
        </NavLink>
        <NavLink to="/doctors">
          <li className="py-1">All Doctors</li>
        </NavLink>
        <NavLink to="/about">
          <li className="py-1">About</li>
        </NavLink>
        <NavLink to="/contact">
          <li className="py-1">Contact</li>
        </NavLink>
      </ul>

      {/* Profile or Login Button */}
      <div className="flex items-center gap-3">
        {token ? (
          <div className="group relative flex items-center gap-2 cursor-pointer">
            <img className="w-8 rounded-full" src={assets.profile_pic} alt="Profile Picture" />
            <img className="w-2.5" src={assets.dropdown_icon} alt="Dropdown Icon" />
            <div className="absolute top-full right-0 mt-2 text-base font-medium text-grey-600 z-20 hidden group-hover:block">
              <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
                <p onClick={() => navigate('/my-profile')} className="hover:text-black cursor-pointer">My Profile</p>
                <p onClick={() => navigate('/my-appointment')} className="hover:text-black cursor-pointer">My Appointments</p>
                <p onClick={() => setToken(false)} className="hover:text-black cursor-pointer">Logout</p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className="bg-primary text-white py-3 px-8 rounded-full font-light hidden md:block"
          >
            Create account
          </button>
        )}

        {/* Mobile Menu Icon */}
        <img
          onClick={() => setShowMenu(true)}
          className="w-6 md:hidden cursor-pointer"
          src={assets.menu_icon}
          alt="Menu Icon"
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-full bg-white z-30 transition-transform transform ${
          showMenu ? 'translate-x-0' : 'translate-x-full'
        } md:hidden`}
      >
        <div className="flex items-center justify-between px-5 py-6 border-b border-gray-200">
          <img className="w-36" src={assets.logo} alt="Logo" onClick={() => navigate('/')} />
          <img
            className="w-7 cursor-pointer"
            src={assets.cross_icon}
            alt="Close Icon"
            onClick={() => setShowMenu(false)}
          />
        </div>
        <ul className="flex flex-col items-center gap-3 mt-2 px-5 text-lg font-medium">
          <NavLink to="/" onClick={() => setShowMenu(false)}>
            Home
          </NavLink>
          <NavLink to="/doctors" onClick={() => setShowMenu(false)}>
            All Doctors
          </NavLink>
          <NavLink to="/about" onClick={() => setShowMenu(false)}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={() => setShowMenu(false)}>
            Contact
          </NavLink>
          <button
            onClick={() => {
              setShowMenu(false);
              navigate(token ? '/my-profile' : '/login');
            }}
            className="bg-primary text-white py-3 px-8 rounded-full font-light mt-5"
          >
            {token ? 'My Profile' : 'Create account'}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
