import React, { useState } from "react";

/*
  ConcentrationCalculator and DilutionCalculator
  - Logic and variable names preserved in spirit (same inputs, same checks, same messages)
  - All styling done with Tailwind utility classes in className
  - Responsive for small devices (iPhone4) to large screens
*/

/* ---------------------- ConcentrationCalculator ---------------------- */
 function ConcentrationCalculator() {
  // inputs & outputs (kept the same names/meanings as your original)
  const [chemicalName, setChemicalName] = useState("");
  const [specificGravity, setSpecificGravity] = useState("");
  const [concentration, setConcentration] = useState("");
  const [molarMass, setMolarMass] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  // handler that preserves the logic used in original script
  const calculateButton = (e) => {
    e.preventDefault();

    const specificGravityVal = parseFloat(specificGravity);
    const concentrationVal = parseFloat(concentration);
    const molarMassVal = parseFloat(molarMass);

    if (isNaN(specificGravityVal) || isNaN(concentrationVal) || isNaN(molarMassVal)) {
      setError("Please fix errors");
      // show error briefly like original
      setTimeout(() => setError(""), 4000);
      return;
    }

    const molarity = (specificGravityVal * 1000 * (concentrationVal / 100)) / molarMassVal;
    // Preserve message style
    setResult(`Molar concentration  of ${chemicalName || "the chemical"}: ${molarity} M`);
  };

  const clear = () => {
    // clear fields exactly like original clear button intention
    setChemicalName("");
    setSpecificGravity("");
    setConcentration("");
    setMolarMass("");
    setResult("");
  };

  return (
    <div className="min-w-[200px] max-w-[500px] mx-auto my-12 w-[95%]">
      <div className="w-full p-5 border border-gray-300 rounded-lg shadow-sm bg-white">
        <h2 className="text-lg sm:text-xl font-semibold mb-3 text-center">Concentration calculator</h2>

        <form onSubmit={calculateButton} className="flex flex-col space-y-3">
          <input
            id="chemical-name"
            type="text"
            placeholder="chemical name/formula (optional)"
            value={chemicalName}
            onChange={(e) => setChemicalName(e.target.value)}
            className="w-full h-8 px-2 text-sm sm:text-base border border-gray-300 rounded"
          />

          <input
            id="specific-gravity"
            type="text"
            placeholder="specific gravity (g/cm³)"
            value={specificGravity}
            onChange={(e) => setSpecificGravity(e.target.value)}
            className="w-full h-8 px-2 text-base border border-gray-300 rounded"
          />

          <input
            id="concentration"
            type="text"
            placeholder="minimum assay(%)"
            value={concentration}
            onChange={(e) => setConcentration(e.target.value)}
            className="w-full h-8 px-2 text-base border border-gray-300 rounded"
          />

          <input
            id="molar-mass"
            type="text"
            placeholder="formula     mass"
            value={molarMass}
            onChange={(e) => setMolarMass(e.target.value)}
            className="w-full h-8 px-2 text-base border border-gray-300 rounded"
          />

          <div>
            {/* result area (matching original #result styling) */}
            <p
              id="result"
              className="mt-1 font-bold w-full min-h-[30px] bg-gray-300 p-2 text-base sm:text-lg rounded"
            >
              {result}
            </p>
            {/* error span (matching .error) */}
            {error && <span className="error text-red-600 text-xs block text-right mt-1">{error}</span>}
          </div>

          <div className="flex justify-center gap-4 mt-2">
            <button
              id="calculate"
              type="submit"
              className="w-24 h-10 bg-green-500 text-white rounded hover:bg-green-600 transition"
            >
              =
            </button>

            <button
              type="button"
              className="clear w-24 h-10 bg-green-500 text-white rounded hover:bg-green-600 transition"
              onClick={clear}
            >
              C
            </button>
          </div>
        </form>
      </div>
    </div>
  );
} export default  ConcentrationCalculator
