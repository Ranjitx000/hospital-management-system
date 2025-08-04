import React from 'react';
import { assets } from '../assets/assets';

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row bg-primary rounded-lg p-6 md:px-10 lg:px-20">
      
      {/* Left Side */}
      <div className="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left justify-center gap-4 py-6 md:py-[10vw]">
        <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-snug md:leading-tight lg:leading-tight">
          Book Appointment With Trusted Doctors
        </p>
        <div className="flex flex-col md:flex-row items-center gap-3 text-sm font-light">
          <img className="w-20 md:w-28" src={assets.group_profiles} alt="Group of doctors" />
          <p className="max-w-xs md:max-w-none">
            Simply browse through our extensive list of trusted doctors,
            <br className="hidden sm:block" />
            schedule your appointment hassle-free.
          </p>
        </div>
        <a
          href="#speciality"
          className="mt-4 md:mt-0 flex items-center gap-2 bg-white px-6 py-2 md:px-8 md:py-3 rounded-full text-gray-600 hover:scale-105 transition-transform duration-300  "
        >
          Book Appointment
          <img className="w-3" src={assets.arrow_icon} alt="Arrow Icon" />
        </a>
      </div>

      {/* Right Side */}
      <div className="md:w-1/2 relative mt-6 md:mt-0">
        <img
          className="w-full rounded-lg md:absolute bottom-0"
          src={assets.header_img}
          alt="Doctor illustration"
        />
      </div>
    </div>
  );
};

export default Header;

