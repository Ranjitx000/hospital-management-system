import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <section className="bg-white py-16 px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">ABOUT <span className="text-indigo-600">US</span></h2>
        <div className="flex flex-col md:flex-row items-center md:space-x-8 mb-8">
          <div className="w-full md:w-1/2">
            <img src={assets.about_image} alt="Doctors" className="rounded-lg" />
          </div>
          <div className="w-full md:w-1/2 text-left mt-6 md:mt-0">
            <p className="text-gray-600 mb-4">
              Welcome To Prescripto, Your Trusted Partner In Managing Your Healthcare Needs Conveniently And Efficiently. 
              At Prescripto, We Understand The Challenges Individuals Face When It Comes To Scheduling Doctor Appointments 
              And Managing Their Health Records.
            </p>
            <p className="text-gray-600 mb-4">
              Prescripto is Committed To Excellence In Healthcare Technology. We Continuously Strive To Enhance Our Platform, 
              Integrating The Latest Advancements To Improve User Experience And Deliver Superior Service. Whether You’re 
              Booking Your First Appointment Or Managing Ongoing Care, Prescripto Is Here To Support You Every Step Of The Way.
            </p>
            <h3 className="text-xl font-semibold mt-4">Our Vision</h3>
            <p className="text-gray-600">
              Our Vision At Prescripto Is To Create A Seamless Healthcare Experience For Every User. We Aim To Bridge The 
              Gap Between Patients And Healthcare Providers, Making It Easier For You To Access The Care You Need, When You Need It.
            </p>
          </div>
        </div>
        <h2 className="text-3xl font-bold mb-6">WHY <span className="text-indigo-600">CHOOSE US</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-6 bg-gray-100 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-indigo-600">EFFICIENCY:</h3>
            <p className="text-gray-600 mt-2">Streamlined Appointment Scheduling That Fits Into Your Busy Lifestyle.</p>
          </div>
          <div className="p-6 bg-gray-100 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-indigo-600">CONVENIENCE:</h3>
            <p className="text-gray-600 mt-2">Access To A Network Of Trusted Healthcare Professionals In Your Area.</p>
          </div>
          <div className="p-6 bg-gray-100 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-indigo-600">PERSONALIZATION:</h3>
            <p className="text-gray-600 mt-2">Tailored Recommendations And Reminders To Help You Stay On Top Of Your Health.</p>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default About

