"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const Page = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-8">
      {/* Navbar */}
      <ul className="flex gap-6 bg-white shadow-md px-6 py-4 rounded-xl">
        <Link href="/">
          <li className="text-lg font-semibold text-blue-600 hover:text-blue-800 cursor-pointer transition">
            Home
          </li>
        </Link>

        <Link href="/about">
          <li className="text-lg font-semibold text-blue-600 hover:text-blue-800 cursor-pointer transition">
            About
          </li>
        </Link>

        <Link href="/contact">
          <li className="text-lg font-semibold text-blue-600 hover:text-blue-800 cursor-pointer transition">
            Contact
          </li>
        </Link>
      </ul>

      {/* Button */}
      <button
        onClick={() => router.push("/about")}
        className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md"
      >
        Go to About
      </button>
    </div>
  );
};

export default Page;
