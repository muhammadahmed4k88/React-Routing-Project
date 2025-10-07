import React from "react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center">
      <h1 className="text-4xl font-bold text-indigo-600 mb-4">
        Welcome to My Website
      </h1>
      <p className="text-gray-600 max-w-md">
        This is the home page. Navigate using the links above to learn more about us or contact us.
      </p>
      <button className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
        Get Started
      </button>
    </div>
  );
}
