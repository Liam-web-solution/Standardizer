import React from "react";
import acidImage  from'./react.svg'


function Description () {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 sm:py-10 flex flex-col sm:flex-row items-center justify-center gap-6 ">
      {/* Image */}
      <div className="flex justify-center w-full sm:w-1/12">
        <img
          src={acidImage}
          alt="Chemical bottles"
          className="w-full max-w-xs  max-sm:w-16 sm:max-w-sm md:max-w-md h-auto object-contain rounded-lg transition-all duration-300 
              animate-[spin360_1s_linear_infinite]"
        />
      </div>

      {/* Text */}
      <div className="w-full sm:w-1/2 text-center sm:text-left border-slate-50 shadow-lg p-2 ">
      <h1 className="text-3xl text-slate-600 font-bold">Acid and Base Standizer</h1>
        <p className="text-sm sm:text-lg md:text-lg text-gray-700 leading-relaxed">
          Standardizer is a compact, high-accuracy programme designed to streamline standardization of acids and base for titration process. Whether you’re standardizing acids or bases, it delivers fast, precise and accurate results with no calculation error. Friendly for both technical and non-technical Laboratory users.,
      
        </p>
      </div>
    </div>
  );
};

export default Description ;
