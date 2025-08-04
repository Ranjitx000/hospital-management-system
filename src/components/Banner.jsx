import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom';


const Banner = () => {
    const navigate=useNavigate()

  return (
    <div>
      <div class="bg-blue-500 text-white p-8 rounded-lg shadow-lg flex items-center justify-between border-red-500 border-2">
  <div>
    <h1 class="text-3xl font-bold">Book Appointment</h1>
    <p class="text-xl mt-2">With 100+ Trusted Doctors</p>
    <button onClick={()=>{navigate('./login');scrollTo(0,0)}} class="mt-4 bg-white text-blue-500 px-6 py-2 rounded-lg font-medium hover:bg-gray-100">
      Create account
    </button>
  </div>
  <div>
    <img src={assets.appointment_img    } alt="Doctor" class="w-60 h-auto   " />
  </div>
</div>

    </div>
  )
}

export default Banner
