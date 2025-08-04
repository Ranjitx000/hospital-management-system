

import React, { useState } from "react";
import { assets } from "../assets/assets";

function Myprofil() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    image:assets.profile_pic,
    name: "ranjit pawar",
    email: "hospital@gmail.com",
    phone: "+91 9561249096",
    address: "1th Cross, vasundhra park, masur Road, maharshtra",
    gender: "Male",
    birthday: "20 July, 2024",
  });

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    setIsEditing(false);
    // Here you can add functionality to save data to backend if required
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  return (       
    <div className="max-w-md mx-auto bg-white shadow-md rounded-lg px-6 py-3 border">
      <div className="flex items-center space-x-4 mb-4">
        <img
          src={profile.image}
          alt="Profile"
          className="w-20 h-20 rounded-full"
        />
      


        {isEditing ? (
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-2 py-1"
            />
          ) : (
            <p    className="text-xl font-bold" >{profile.name}</p>
          )}



      </div>

      <div className="space-y-4">
        <div >
          <h2 className="text-gray-600 font-semibold">CONTACT INFORMATION</h2>
          <div className="flex items-center ">
          <label className="block text-gray-700 font-bold">Email:</label>
          {isEditing ? (
            <input 
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="w-full border border-gray-900 rounded-md px-2 py-1   "
            />
          ) : (
            <p   className="px-3" >{profile.email}</p>
          )}
          </div>
          <div className="flex">
          <label className="block text-gray-700 font-bold">Phone:</label>
          {isEditing ? (
            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-2 py-1"
            />
          ) : (
            <p className="px-3">{profile.phone}</p>
          )}
          </div>

          <div className="flex">
          <label className="block text-gray-700 font-bold">Address:</label>
          {isEditing ? (
            <input
              type="text"
              name="address"
              value={profile.address}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-2 py-1"
            />
          ) : (
            <p className="px-3">{profile.address}</p>
          )}
</div>
        </div>

        <div>
          <h2 className="text-gray-600 font-semibold">BASIC INFORMATION</h2>
          <label className="block text-gray-700 font-bold">Gender:</label>
          {isEditing ? (
            <input
              type="text"
              name="gender"
              value={profile.gender}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-2 py-1"
            />
          ) : (
            <p>{profile.gender}</p>
          )}
          <label className="block text-gray-700 font-bold">Birthday:</label>
          {isEditing ? (
            <input
              type="text"
              name="birthday"
              value={profile.birthday}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-2 py-1"
            />
          ) : (
            <p>{profile.birthday}</p>

          )}
        </div>
      </div>

      <div className="flex justify-end mt-6">
        {isEditing ? (
          <button
            onClick={handleSaveClick}
            className="bg-blue-500 text-white px-4 py-2 rounded-md"
          >
            Save information
          </button>
        ) : (
          <button
            onClick={handleEditClick}
            className="bg-gray-500 text-white px-4 py-2 rounded-md"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
}

export default Myprofil;
