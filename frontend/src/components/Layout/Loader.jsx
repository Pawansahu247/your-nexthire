import React, { useEffect, useState } from "react";

const Loader = () => {
  const [progress, setProgress] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) { clearInterval(interval); return 100; }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => setFade(true), 200);
    }
  }, [progress]);

  return (
    <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-opacity duration-700 ${fade ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-pink-100 rounded-full opacity-40 animate-pulse" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-100 rounded-full opacity-40 animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-50 rounded-full opacity-30 animate-ping" style={{ animationDuration: "3s" }} />
      </div>

      {/* Logo + Name */}
      <div className="relative flex flex-col items-center gap-4">
        {/* Logo with pulse ring */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 opacity-20 animate-ping scale-110" />
          <img
            src="/NextHire.png"
            alt="NextHire"
            className="w-40 h-40 object-contain relative z-10 animate-bounce"
            style={{ animationDuration: "2s" }}
          />
        </div>

        {/* Brand Name with gradient */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 via-red-400 to-purple-600 bg-clip-text text-transparent tracking-wide">
            NextHire
          </h1>
          <p className="text-slate-400 text-sm mt-1 tracking-widest uppercase">Find Your Dream Job</p>
        </div>

        {/* Progress Bar */}
        <div className="w-64 mt-4">
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-pink-500 via-red-400 to-purple-600 transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-center text-xs text-slate-400 mt-2">{progress}%</p>
        </div>

        {/* Dots */}
        <div className="flex gap-2 mt-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loader;
