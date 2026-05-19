import React from 'react'
import Image from 'next/image';

const page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-100 via-pink-100 to-indigo-100 p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md text-center hover:scale-105 transition-transform duration-300">
        <h1 className="text-4xl font-extrabold text-purple-700 mb-6">
          About Page
        </h1>

        <div className="flex justify-center">
          <Image
            src={"/about us.jpg"}
            alt="About Us"
            width={220}
            height={220}
            className="rounded-2xl shadow-lg border-4 border-purple-200 hover:rotate-2 transition-transform duration-300"
          />
        </div>

        <p className="text-gray-600 mt-6 text-lg">
          Welcome to our beautiful About page 
        </p>
      </div>
    </div>
  );
}

export default page
