import React, { useState } from "react";

const ChangeUser = () => {

  const [Data, setData] = useState({
    username: "jr Developer",
    Role: "Developer",
    Photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAi4msJyCHvo_FibdXzeQsHouV21RIzixH_Q&s",
    background: "bg-[white]"
  });
   function change() {
    let o ={...Data};
    o.username = "sr. panda Developer";
    o.Role = "Upgrade Developer";
    o.Photo = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2bdjIP1lFV5adH_WDotnp161-_qKhGgzl_g&s";
    o.background = "bg-[#300]";
    setData(o);
  }
  return (
    <section className="flex items-center justify-center min-h-screen bg-black">

      <div className={`w-[300px] h-[400px] rounded-2xl p-4 ${Data.background}`}>

        {/* Image Section */}
        <div className="relative">
          <img
            src={Data.Photo}
            alt="profile"
            className="w-full h-[320px] object-cover rounded-2xl"
          />

          {/* Name Badge */}
          <h1 className="absolute top-3 left-1/2 -translate-x-1/2 bg-white text-red-500 font-bold px-4 py-1 rounded-full text-sm">
            {Data.username}
          </h1>
        </div>

        {/* Bottom Section */}
        <div className="flex items-center justify-between mt-3">

          <div className="flex items-center gap-2">
            <img
              src={Data.Photo}
              alt="avatar"
              className="w-8 h-8 rounded-full"
            />

            <div>
              <p className="text-xs text-black font-semibold">@{Data.username}</p>
              <p className="text-[10px] text-gray-500">32 min ago</p>
            </div>
          </div>

          <button className="bg-black text-white text-xs px-3 py-1 rounded-lg" onClick={change}>
            {Data.Role}

          </button>

        </div>

      </div>

    </section>
  );
};

export default ChangeUser;