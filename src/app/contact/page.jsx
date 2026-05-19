import React from 'react'
import Image from 'next/image';

const page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-cyan-100 to-indigo-200 p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-center gap-6 max-w-md hover:scale-105 transition-transform duration-300">
        <h1 className="text-4xl font-extrabold text-blue-700">Contact Page</h1>

        <Image
          src={"/contact us.webp"}
          alt="Contact Us"
          width={220}
          height={220}
          className="rounded-2xl shadow-lg border-4 border-blue-200 hover:rotate-2 transition-transform duration-300"
        />

        <p className="text-gray-600 text-center text-lg">
          Feel free to contact us anytime 
        </p>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-blue-700 transition-colors duration-300">
          Get In Touch
        </button>
      </div>
    </div>
  );
}

export default page
