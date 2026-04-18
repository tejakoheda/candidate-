import { useState } from "react";
import { FaCalculator, FaMoneyBillWave, FaCoins, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const HikeCalculator = () => {
  const navigate = useNavigate();
  const [currentSalary, setCurrentSalary] = useState("");
  const [expectedSalary, setExpectedSalary] = useState("");

  const handleCurrentChange = (e) => {
    const val = e.target.value;
    if (val === "" || Number(val) >= 0) setCurrentSalary(val);
  }

  const handleExpectedChange = (e) => {
    const val = e.target.value;
    if (val === "" || Number(val) >= 0) setExpectedSalary(val);
  }

  const current = parseFloat(currentSalary) || 0;
  const expected = parseFloat(expectedSalary) || 0;

  let hike = 0;
  if (current > 0) {
    hike = ((expected - current) / current) * 100;
  }
  const isPositive = hike >= 0;

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-xl shadow-lg border border-gray-100 relative">
      <button onClick={() => navigate(-1)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors" title="Close Calculator">
        <FaTimes size={20} />
      </button>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-primary-100 to-primary-50 rounded-lg text-primary-600 shadow-sm border border-primary-100">
          <FaCalculator size={24} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Hike Calculator</h2>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-2">
            <FaCoins className="text-primary-500" /> Current Salary
          </label>
          <input
            type="number"
            min="0"
            value={currentSalary}
            onChange={handleCurrentChange}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:bg-white outline-none transition-all"
            placeholder="Enter current salary (e.g. 50000)"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-2">
            <FaMoneyBillWave className="text-primary-500" /> Expected Salary
          </label>
          <input
            type="number"
            min="0"
            value={expectedSalary}
            onChange={handleExpectedChange}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:bg-white outline-none transition-all"
            placeholder="Enter expected salary (e.g. 70000)"
          />
        </div>

        {(current > 0 || String(expectedSalary).length > 0) && (
          <div className={`mt-8 p-5 rounded-xl border-2 transform transition-all shadow-sm ${current > 0 && expected > 0 ? 'scale-100 opacity-100' : 'scale-95 opacity-50'} ${isPositive ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <div className="flex flex-col items-center text-center">
              <span className={`text-4xl mb-2 drop-shadow-md ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                {isPositive ? '📈' : '📉'}
              </span>
              <p className={`text-base font-bold mb-1 ${isPositive ? 'text-green-800' : 'text-red-800'}`}>
                {isPositive ? (expected === current ? "No change in salary." : "Great! Your salary will increase by:") : "Oops! Your salary will decrease by:"}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-5xl font-extrabold ${isPositive ? 'text-green-600' : 'text-red-600'} tracking-tight drop-shadow-sm`}>
                  {Math.abs(hike).toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HikeCalculator;
