import React from 'react';
import ecoGif from '../assets/planting-seeds.gif';
export default function Home(){
  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 px-6">
      <div className="text-center md:text-left md:max-w-lg space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-gray-100">
        Welcome to EcoEcho
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
        Track your eco-friendly actions, earn badges, and join a community making a difference.
        </p>

      <div>
        <a href="/signup" className="inline-block text-gray-100 bg-green-600 hover:bg-green-500 dark:bg-green-700 dark:hover:bg-green-600 py-3 px-6 mx-2 rounded-lg shadow-lg transition">Get Started</a>
        <a href="/actions" className="inline-block text-gray-200 bg-gray-900 dark:text-gray-900 dark:bg-gray-300 hover:bg-gray-700 dark:hover:bg-gray-100 py-3 px-6 mx-2 rounded-lg shadow-lg transition">Browse actions</a>
        </div>
      </div>

      <div className="mt-10 md:mt-0 md:ml-10 md:max-w-lg md:h-auto flex justify-center">
        <img
        src={ecoGif}
        alt="Planting seeds"
        className="max-w-full h-auto rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
}
