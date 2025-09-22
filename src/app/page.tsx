"use client";

import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-200 to-blue-200 flex flex-col items-center justify-center text-center px-6 py-10 space-y-8">
      {/* Welcome */}
      <h1 className="text-4xl font-bold text-gray-800">Welcome</h1>

      {/* Description */}
      <p className="text-lg text-gray-700 max-w-2xl">
        Animals are an important part of our world. They bring beauty, balance,
        and life to nature. We should always protect and care for them.
      </p>

      {/* 4 Pictures */}
      <div className="grid grid-cols-2 gap-6 mt-6">
        <img
          src="a1.png"
          alt="Animal 1"
          className="rounded-xl shadow-lg"
        />
        <img
          src="a2.jpg"
          alt="Animal 2"
          className="rounded-xl shadow-lg"
        />
        <img
          src="a3.jpg"
          alt="Animal 3"
          className="rounded-xl shadow-lg"
        />
        <img
          src="a4.jpg"
          alt="Animal 4"
          className="rounded-xl shadow-lg"
        />
      </div>

      {/* Visit Button */}
      <div className="mt-8">
        <button className="px-8 py-3 bg-indigo-600 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-indigo-700 transition">
          Visit
        </button>
      </div>
    </div>
  );
};

export default HomePage;
