import React from 'react'
import { Contact, Images } from 'lucide-react';

const Card = ({ photo, name, bio, followers, photos }) => {
  return (
    <div className="Card bg-orange-500 w-[300px] border border-white rounded-3xl p-2 shadow-lg">

      {/* Profile Image */}
      <img 
        src={photo}
        alt={name}
        className="w-full h-48 object-cover rounded-2xl"
      />

      {/* Content */}
      <div className="content p-4">
        <h2 className="text-2xl font-bold my-2">{name}</h2>
        <p className="text-md text-white/90 mb-2">{bio}</p>
      </div>

      {/* Stats */}
      <div className="number py-4 px-2 flex justify-between items-center">
        <p className="font-medium flex items-center gap-2">
          <Contact size={20} /> {followers}
        </p>

        <p className="font-medium flex items-center gap-2">
          <Images size={20} /> {photos}
        </p>

        <button className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600">
          Follow
        </button>
      </div>
    </div>
  );
};

export default Card;