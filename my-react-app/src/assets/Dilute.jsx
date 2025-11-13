import React, {useState} from "react";
 function DilutionCalculator() {
  // preserved input names and output
  const [substanceName, setSubstanceName] = useState("");
  const [initialConcentration, setInitialConcentration] = useState("");
  const [finalConcentration, setFinalConcentration] = useState("");
  const [finalVolume, setFinalVolume] = useState("");
  const [answer, setAnswer] = useState("");
  const [inputError, setInputError] = useState("");

  // Keep same calculation logic & messages
  const calculateBtn = (e) => {
    e.preventDefault();

    const initialConcentrationVal = parseFloat(initialConcentration);
    const finalConcentrationVal = parseFloat(finalConcentration);
    const finalVolumeVal = parseFloat(finalVolume);
    const substanceNameVal = substanceName;

    let reagentName = substanceNameVal ? `${substanceNameVal}` : " the chemical";

    if (isNaN(initialConcentrationVal) || isNaN(finalConcentrationVal) || isNaN(finalVolumeVal)) {
      setInputError("Please fix errors");
      setTimeout(() => setInputError(""), 5000);
      return;
    }

    if (initialConcentrationVal < finalConcentrationVal) {
      setInputError("Error in concentration variation");
      setTimeout(() => setInputError(""), 5000);
      setAnswer("");
      return;
    }

    const initialVolume = ((finalConcentrationVal * finalVolumeVal) / initialConcentrationVal).toFixed(4);
    const waterVolume = (finalVolumeVal - initialVolume).toFixed(4);

    // match the original message style and units
    setAnswer(`Add ${initialVolume}cm\u00B3 of ${reagentName} to ${waterVolume} cm\u00B3  of water`);
  };

  const clearBtn = () => {
    // clear values (keeps same clear semantics)
    setSubstanceName("");
    setInitialConcentration("");
    setFinalConcentration("");
    setFinalVolume("");
    setAnswer("");
  };

  return (
    <div className="min-w-[200px] max-w-[500px] mx-auto my-6 w-[95%]">
      <div className="w-full p-5 border border-gray-300 rounded-lg shadow-sm bg-white">
        <h2 className="text-lg sm:text-xl font-semibold mb-3 text-center">Dilution Calculation</h2>

        <form onSubmit={calculateBtn} className="flex flex-col space-y-3">
          <input
            id="substance-name"
            type="text"
            placeholder="chemical name/formula (optional)"
            value={substanceName}
            onChange={(e) => setSubstanceName(e.target.value)}
            className="w-full h-8 px-2 text-sm sm:text-base border border-gray-300 rounded"
          />

          <input
            id="initial-concentration"
            type="text"
            placeholder="initial concentration (M)"
            value={initialConcentration}
            onChange={(e) => setInitialConcentration(e.target.value)}
            className="w-full h-8 px-2 text-base border border-gray-300 rounded"
          />

          <input
            id="final-Concentration"
            type="text"
            placeholder="Required concentration (M)"
            value={finalConcentration}
            onChange={(e) => setFinalConcentration(e.target.value)}
            className="w-full h-8 px-2 text-base border border-gray-300 rounded"
          />

          <input
            id="final-volume"
            type="text"
            placeholder="Required volume (cm³)"
            value={finalVolume}
            onChange={(e) => setFinalVolume(e.target.value)}
            className="w-full h-8 p-4text-lg border border-gray-400 rounded"
          />

          <div>
            <p
              id="answer"
              className="mt-1 font-bold w-full min-h-[30px] bg-gray-300 p-2 text-base sm:text-lg rounded"
            >
              {answer}
            </p>

            {inputError && (
              <div>
                <span className="input-error text-red-600 text-xs block text-right mt-1">{inputError}</span>
              </div>
            )}
          </div>

          <div className="flex justify-center gap-4 mt-2">
            <button
              id="calculation"
              type="submit"
              className="w-24 h-10 bg-green-500 text-white rounded hover:bg-green-600 transition"
            >
              =
            </button>

            <button
              id="del"
              type="button"
              className="w-24 h-10 bg-green-500 text-white rounded hover:bg-green-600 transition"
              onClick={clearBtn}
            >
              C
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DilutionCalculator

