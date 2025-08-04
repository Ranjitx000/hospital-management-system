import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Appcontext } from '../context/Appcontext'; // Correct import (lowercase "c")
import { assets } from '../assets/assets';
import RealetedDocter from '../components/RealetedDocter';

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencysymbol } = useContext(Appcontext);
const daysofweek=['SUN','MON','TUE','WED','THU','FRI','SAT']

  const [docinfo, setdocinfo] = useState(null);
  const [docslot, setDocslot] = useState([]);
  const [slotindex, setIndex] = useState(0);
  const [slottime, setTime] = useState('');

  // Fetch doctor info
  const fetchDocInfo = async () => {
    if (doctors && doctors.length > 0) {
      const docinfo = doctors.find(doc => doc._id === docId);
      setdocinfo(docinfo);
    }
  };

  // Get available slots for the doctor
  // Get available slots for the doctor
const getavailableslot = async () => {
  setDocslot([]);

  let today = new Date(); // Get the current date and time

  for (let i = 0; i < 7; i++) {
    let currentDate = new Date(today); // Clone today's date
    currentDate.setDate(today.getDate() + i); // Increment the date by i days

    let endTime = new Date();
    endTime.setDate(today.getDate() + i);
    endTime.setHours(21, 0, 0, 0); // Set end time to 9 PM for each day

    if (i === 0) { // Check for today
      // If it's today, start from the next available time
      currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10);
      currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0); // Start from the next half-hour
    } else {
      // For other days, start from 10:00 AM
      currentDate.setHours(10);
      currentDate.setMinutes(0);
    }

    let slots = [];

    // Loop to create time slots from start time to end time (9 PM)
    while (currentDate < endTime) {
      let formattedTime = currentDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      slots.push({
        datetime: new Date(currentDate),
        time: formattedTime
      });

      currentDate.setMinutes(currentDate.getMinutes() + 30); // Increment by 30 minutes
    }

    // Append the slots to the docslot state
    setDocslot(prev => ([...prev, slots]));
  }
};


  // Fetch doctor info when component mounts
  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);

  // Fetch available slots when doctor info is available
  useEffect(() => {
    if (docinfo) {
      getavailableslot();
    }
  }, [docinfo]);

  // Log the available slots
  useEffect(() => {
    console.log(docslot);
  }, [docslot]);


  return (
    docinfo && (
      <div>
        <div className='flex flex-col sm:flex-row gap-4 '>
          <div>
            <img className='bg-primary w-full sm:max-w-72 rounded-lg' src={docinfo.image} alt={docinfo.name} />
          </div>
          <div className='flex-1 border gap-4 border-gray-500 rounded-lg p-8 px-7 bg-white max-2 mt-[-80px]  sm:mt-0'>
            <p className='flex items-center  text-gray-900 text-lg font-medium'>
            Docter Name:-  {docinfo.name} <img className='w-5' src={assets.verified_icon} alt="Verified Icon" />
            </p>
            <div className='text-green-600 flex items-center gap-2'>
              <p className='text-red-400'>
                {docinfo.degree} - {docinfo.speciality}
              </p>
              <button>{docinfo.experience} Years of Experience</button>
            </div>
            <div className='text-lg'>
              <p>
                About <img src={assets.info_icon} alt="Info Icon" />
              </p>
              <p>{docinfo.about}</p>
            </div> 
            <p className='mt-5' >Appointment fee: <span className='text-gray-900 '> {docinfo.fees}0{currencysymbol}</span></p>
          </div>
        </div>
        <div className='sm:ml-72 sm:pl-4 font-medium  text-gray-700'>
<p>Booking Slots</p>

        </div>
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
  {
    docslot.length > 0 ? (
      docslot.map((item, index) => (
        <div  onClick={()=>setIndex(index)} className={`text-center py-6 min-w-16 rounded-full cursor-pointer   ${slotindex === index ? 'text-green-500 bg-blue-100' : 'border border-gray-200'} key={index}`}>
          <p>{item[0] && daysofweek[item[0].datetime.getDay()]}</p>
          <p > {item[0] && item[0].datetime.getDate()}</p>
        </div>
      ))
    ) :   (
      <p>No available slots</p> // Show a message if there are no slots
    )
  }
</div>
<div className='flex items-center  gap-3 w-full overflow-x-scroll mt-4 ${i}'>
  {doctors.length > 0 && docslot.length > 0 && docslot[slotindex].map((item, index) => (

    <p onClick={()=>setDocslot(item.time)} key={index} className={`text-sm  font-light  flex-shrink-0 px-5 py-2  rounded-full  cursor-pointer ${item.time===slottime ? 'bg-primary  text-white ':'text-gray-800 border  border-gray-900 '}`}>
     {item.time.toLowerCase()}
    </p>

  ))}
</div>
<div className='py-4 flex justify-center'>
  <button type="button" className='bg-primary text-white text-sm font-light  px-14 py-3 rounded-full '> BOOK an Appointment</button>
</div>
<RealetedDocter     docId={docId} speciality={docinfo.speciality} />
      </div>
    )
  );
};

export default Appointment;



