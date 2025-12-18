"use client";

import { useMemo, useState} from "react";

const App = () => {
  const [num, setNum] = useState(0);
  const [ename, setEname] = useState("");
  
  const result = useMemo(() => heavyCalc(num), [num]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="border-4 border-blue-500 rounded-xl p-10 bg-white shadow-xl flex flex-col items-center gap-6 w-[400px]">

        <h1 className="text-4xl font-bold text-gray-800">
          {num} : {result}
        </h1>

        <div className="flex gap-4">
          <button
            onClick={() => setNum((prev) => prev + 1)}
            className="px-6 py-2 bg-green-500 text-white text-xl rounded-lg shadow hover:bg-green-600 transition"
          >
            +
          </button>

          <button
            onClick={() => setNum((prev) => prev - 1)}
            className="px-6 py-2 bg-red-500 text-white text-xl rounded-lg shadow hover:bg-red-600 transition"
          >
            -
          </button>
        </div>

        <input
          type="text"
          placeholder="Enter name"
          value={ename}
          onChange={(e) => setEname(e.target.value)}
          className="border border-gray-300 rounded-md px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <h2 className="text-xl font-semibold text-gray-700">
          {ename}
        </h2>
      </div>
    </div>
  );
};

// Optimized heavy calculation
const heavyCalc = (n) => { 
  for (let i = 0; i < 999_999_999; i++) ;  
  return n * 2;
};

export default App;
