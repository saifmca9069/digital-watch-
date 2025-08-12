import { useState, useEffect } from "react";

const App = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  function formatTime() {
    let hours = time.getHours();
    const minutes = time.getMinutes().toString().padStart(2, "0");
    const seconds = time.getSeconds().toString().padStart(2, "0");
    const meridiem = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours}:${minutes}:${seconds} ${meridiem}`;
  }

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="bg-gray-900 bg-opacity-60 rounded-2xl px-10 py-6 shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-gray-700">
        <span className="text-white text-[6rem] font-bold font-mono [text-shadow:0_0_6px_rgba(255,215,0,0.6)]">
          {formatTime()}
        </span>
      </div>
    </div>
  );
};

export default App;
