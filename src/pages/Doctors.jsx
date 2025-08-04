import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Appcontext } from '../context/Appcontext';

const Doctors = () => {
  const { speciality } = useParams(); // Getting speciality from route params
  const { doctors } = useContext(Appcontext); // Accessing doctors from context
  const [filterDoc, setFilterDoc] = useState([]); // Correct useState with empty array initialization
const [showfilter ,setshowFilter]=useState(false)
  const navigate = useNavigate(); // useNavigate from react-router-dom for navigation

  // Function to filter doctors based on the speciality
  const applyfilter = () => {
    if (speciality) {
      // Filter doctors by speciality
      const filtered = doctors.filter((doc) => doc.speciality === speciality);
      setFilterDoc(filtered);
    } else {
      // Show all doctors if no speciality is specified
      setFilterDoc(doctors);
    }
  };

  // Call applyfilter when `doctors` or `speciality` changes
  useEffect(() => {
    applyfilter(); // Correct invocation of applyfilter function
  }, [doctors, speciality]); // Ensure the function is called when doctors or speciality changes

  return (
    <div>
      <p className='text-gray-900'>Browse through the doctors specialists.</p>

      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
        <button className={`py-1 px-3  border rounded  text-sm  transition-all  sm:hidden  ${showfilter ? 'bg-primary text-white ':''} ` } onClick={()=>setshowFilter(prev=>!prev)}>  Filters </button>
        <div className={`flex flex-col gap-5 text-sm text-gray-900  ${showfilter ? 'flex':'hidden sm:flex '}`}>

          <p onClick={() => navigate('/doctors/General physician') } className="w-[94vw] sm:w-auto pl-3 py-1.5 pr-12 border border-gray-300 rounded translate-all cursor-pointer "  >
            General physician
          </p>
          <p onClick={() => navigate('/doctors/Gynecologist')}    className="w-[94vw] sm:w-auto pl-3 py-1.5 pr-12 border border-gray-300 rounded translate-all cursor-pointer">
            Gynecologist
          </p>
          <p onClick={() => navigate('/doctors/Dermatologist')} className="w-[94vw] sm:w-auto pl-3 py-1.5 pr-12 border border-gray-300 rounded translate-all cursor-pointer">
            Dermatologist
          </p>
          <p onClick={() => navigate('/doctors/Pediatricians')} className="w-[94vw] sm:w-auto pl-3 py-1.5 pr-12 border border-gray-300 rounded translate-all cursor-pointer">
            Pediatricians
          </p>
          <p onClick={() => navigate('/doctors/Neurologist')} className="w-[94vw] sm:w-auto pl-3 py-1.5 pr-12 border border-gray-300 rounded translate-all cursor-pointer">
            Neurologist
          </p>
          <p onClick={() => navigate('/doctors/Gastroenterologist')} className="w-[94vw] sm:w-auto pl-3 py-1.5 pr-12 border border-gray-300 rounded translate-all cursor-pointer">
            Gastroenterologist
          </p>
        </div>

        {/* Display filtered doctors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filterDoc.length > 0 ? (
            filterDoc.map((item, index) => (
              <div
                onClick={() => navigate(`/appointment/${item._id}`)} // Navigate to the doctor's appointment page
                key={index}
                className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500"
              >
                <img
                  className="bg-blue-50 w-full h-60 object-cover"
                  src={item.image}
                  alt={item.name}
                />
                <div className="p-4">
                  <div className="flex items-center gap-2 text-sm text-green-500">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <p>Available</p>
                  </div>
                  <p className="text-gray-900 text-lg font-medium">{item.name}</p>
                  <p className="text-green-600 text-sm">{item.speciality}</p>
                </div>
              </div>
            ))
          ) : (
            <p>No doctors found for this speciality</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;


