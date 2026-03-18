import React from "react";

const Shoes = ({image,name,}) => {
  return (
    <div>
      <>
        <div className=" m-20 h-[400px] w-[300px] bg-yellow-50 rounded-3xl p-5 shadow-lg">
          <div className="image  ">
            <img
              className="w-full h-60 object-cover rounded-3xl"
              src={image}
              alt={name}
            />
            <button className=" btn absolute h15 text-[10px] left-[115px] top-[115px] bg-white text-black px-5 py-2 rounded-xl">
              Best Saleer
            </button>
            <img
              className="absolute h-10 w-10 rounded-3xl top-[111px] left-[300px] "
              src="data:image/png;base64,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"
              alt=""
            />
          </div>
          <p className="text-black  font-bold">{name}</p>
          <p className="text-gray-700   text-[13px]">
            {details}
          </p>
          <p className="text-black m-5 font-bold">${price.toFixed(2)}</p>
          <button className=" absolute bg-black text-white px-5 py-2 rounded-xl bottom-[315px] left-[250px]">
            buy now{" "}
          </button>
        </div>
      </>
    </div>
  );
};

export default Shoes;
