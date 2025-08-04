import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
      <section className="bg-white py-16 px-8">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center">
        {/* Image Section */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end mb-8 md:mb-0">
          <img
            src={assets.contact_image}  // Replace with actual image path
            alt="Doctor and Patient"
            className="w-72 h-72 md:w-80 md:h-80 rounded-lg border-2 border-blue-500"
          />
        </div>

        {/* Contact Info Section */}
        <div className="w-full md:w-1/2 md:pl-10 text-left">
          <h2 className="text-3xl font-bold mb-4">CONTACT <span className="text-indigo-600">US</span></h2>
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800">OUR OFFICE</h3>
            <p className="text-gray-600">415124  Station<br />Suite 350, karad  </p>
            <p className="text-gray-600 mt-2">Tel: (91) 9561249096 <br />Email: hospital@gmail.com</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">CAREERS AT PRESCRIPTO</h3>
            <p className="text-gray-600 mb-4">Learn more about our teams and job openings.</p>
            <button className="px-4 py-2 border border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition rounded">
              Explore Jobs
            </button>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Contact
