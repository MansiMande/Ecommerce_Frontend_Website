import React from "react";

const HomeSectionCard = ({ product }) => {
  return (
    <div className="flex justify-center px-2">

      <div
        className="
          cursor-pointer flex flex-col items-center
          bg-white/90 backdrop-blur-sm
          rounded-xl overflow-hidden
          w-[12rem]
         
          shadow-md
          transition-all duration-300 ease-out
          hover:shadow-xl hover:-translate-y-2
          group
        "
      >
        {/* Image Section */}
        <div className="h-[11rem] w-full overflow-hidden flex justify-center bg-gradient-to-b from-gray-50 to-white">
          <img
            className="
              object-cover object-top
              h-full w-[8rem]
              transition-transform duration-500
              group-hover:scale-110
            "
            src={product.imageUrl}
            alt={product.title}
          />
        </div>

        {/* Text Section */}
        <div className="p-4 text-center space-y-1">
          <h3 className="text-sm font-semibold text-gray-900 tracking-wide">
            {product.brand}
          </h3>

          <p className="text-xs text-gray-500 line-clamp-2">
            {product.title}
          </p>
        </div>

        {/* Bottom Accent Line */}
        <div className="w-0 group-hover:w-full h-[3px] bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300"></div>
      
      
      
      
      
      </div>

    </div>
  );
};

export default HomeSectionCard;