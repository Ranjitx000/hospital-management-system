import React, { useContext } from 'react';
import { Appcontext } from '../context/Appcontext';

const Myappointment = () => {
  const { doctors } = useContext(Appcontext); // Ensure AppContext is correctly imported

  return (
    <div className="p-4 sm:p-6">
      <p className="text-xl sm:text-2xl font-semibold mb-4">My appointments</p>
      <div className="space-y-4">
        {doctors.slice(0, 3).map((item, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 border rounded-lg shadow-md bg-white"
          >
            {/* Doctor's Image */}
            <div className="flex items-center mb-4 sm:mb-0">
              <img
                src={item.image}
                alt="Doctor"
                className="w-[200px] h-[200px] sm:w-[160px] sm:h-[180px] rounded-lg mr-4 sm:mr-6"
              />
              <div>
                {/* Doctor's Info */}
                <p className="text-lg font-semibold">{item.name}</p>
                <p className="text-sm text-gray-500">{item.specilality}</p>
              </div>
            </div>

            {/* Address and Date/Time */}
            <div className="text-sm text-gray-700 mb-4 sm:mb-0 sm:text-left">
              <p className="font-semibold">Address:</p>
              <p>{item.address.line1}</p>
              <p>{item.address.line2}</p>
              <p className="mt-2">
                <span className="font-semibold">Date & Time:</span> 25, July,
                2024 | 8:30 PM
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <button className="bg-blue-500 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-md hover:bg-blue-600">
                Pay here
              </button>
              <button className="border border-gray-300 px-3 py-2 sm:px-4 sm:py-2 rounded-md hover:bg-gray-100">
                Cancel appointment
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Myappointment;



