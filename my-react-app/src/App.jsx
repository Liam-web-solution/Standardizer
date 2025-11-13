import React from "react";
import ConcentrationCalculator from "./assets/Stock";
import DilutionCalculator from "./assets/Dilute";

import Description from "./assets/Description";
 function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-6 flex flex-col items-center">
      <Description /> 
      <ConcentrationCalculator />
      <DilutionCalculator />
     
    </div>
  );
} 
export default App