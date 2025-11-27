import React from "react";

export const Items = ({ id, name, price, emoji, desc }) => {
  return (
    <div className="flex grid-cols-4 w-full ">
      <div className=" flex w-75 flex-col border-gray-900 rounded-xl mt-5 mx-auto overflow-hidden shadow-xl shadow-gray-700 h-80">
        <p className="bg-[#f6f3f4] text-6xl p-6 w-full h-50 flex items-center justify-center">
          {emoji}
        </p>
        <p className="flex p-3 text-l font-bold ">{name}</p>
        <p className="flex pb-3 pl-3 text-m  ">{desc}</p>
        <div className="flex flex-row gap-5">
        <p className="flex p-3 items-center font-bold text-xl mb-5">${price}</p>
        <button className="bg-blue-50 rounded-xl p-2 mb-5">Details</button>
        <button className="bg-blue-600 rounded-xl p-2 text-white mb-5">Add to cart</button>
        </div>
        
      </div>
    </div>
  );
};
