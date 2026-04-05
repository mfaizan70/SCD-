import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Mycart({ image, title, date, address, id }) {
  return (
    <div className="flex bg-gray-100 rounded-xl shadow-md p-4 mb-6 items-center justify-between">
      <Image
        src={image}
        alt={title}
        width={300}
        height={160}
        className="rounded-lg object-cover"
      />

      <div className="flex-1 ml-6">
        <h2 className="text-lg font-semibold">{title}</h2>
        {/* Updated date color to nearly black */}
        <p className="text-sm font-bold text-gray-900 mt-1">{date}</p>
        <p className="text-gray-500 text-sm">{address}</p>
      </div>

      <Link
        href={`/events/${id}`}
        className="bg-green-500 text-white text-sm px-5 py-2 rounded-md hover:bg-green-600 transition"
      >
        Explore Event →
      </Link>
    </div>
  );
}