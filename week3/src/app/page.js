import React from "react";
import { CiFacebook, CiLinkedin } from "react-icons/ci";
import { FaYoutube, FaTools } from "react-icons/fa";

export default function Home() {
  return (
    <div className="bg-[#05051c] text-white min-h-screen">

      {/* ================= NAVBAR ================= */}
      <div className="flex justify-between items-center px-10 py-6">
        <h1 className="text-yellow-400 font-bold">NEXT JS</h1>
        <button className="bg-blue-400 text-black px-6 py-1 rounded-md">
          CV
        </button>
      </div>

      {/* ================= HERO ================= */}
      <div className="flex flex-col items-center text-center px-4">
        <h1 className="text-4xl font-bold mt-6">John Wick</h1>
        <p className="text-gray-300 mt-2">Actor and Artist</p>

        <p className="text-gray-400 max-w-xl mt-4 text-sm">
          John Wick is a 2014 American neo-noir action thriller film directed by Chad
          Stahelski in his directorial debut and a screenplay by Derek Kolstad.
        </p>

        {/* Social Icons */}
        <div className="flex gap-6 text-xl mt-4">
          <CiFacebook />
          <FaYoutube />
          <CiLinkedin />
        </div>

        {/* Profile Image */}
        <div className="mt-6 w-36 h-36 rounded-full border-4 border-white overflow-hidden">
          <img
            src="/img.jpg"
            alt="John Wick"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* ================= SERVICES ================= */}
      <div className="px-10 mt-16">
        <h2 className="font-bold text-lg mb-3">Services I Offer</h2>

        <p className="text-gray-400 text-sm max-w-4xl mb-10">
          Legendary assassin John Wick (Keanu Reeves) retired from his violent career
          after marrying the love of his life. Her sudden death leaves John in deep
          mourning. When sadistic mobster Iosef Tarasov and his thugs steal John's prized
          car and kill the puppy that was a last gift from his wife, John unleashes the
          remorseless killing machine within and seeks vengeance.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          {/* ================= CARD ================= */}
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-white text-black p-6 rounded-xl text-center"
            >
              <FaTools className="text-3xl mx-auto mb-4" />

              {/* BOLD HEADING */}
              <h3 className="font-extrabold text-lg mb-2">
                Dummy Text
              </h3>

              <p className="text-sm text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Deleniti suscipit iure corporis temporibus exercitationem
                nesciunt impedit modi.
              </p>

              {/* SECOND DUMMY TEXT (BOTTOM) */}
              <p className="text-xs text-gray-500 mt-4">
                Dummy text
              </p>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}