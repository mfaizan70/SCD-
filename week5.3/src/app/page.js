import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-200">

      {/* Top Section */}
      <div className="bg-teal-500 py-16 text-center text-white">
        <h1 className="text-4xl font-light">
          Programming for everyone
        </h1>
      </div>

      {/* Card */}
      <div className="flex justify-center -mt-12">
        <div className="bg-slate-700 w-[650px] rounded-xl shadow-lg p-10 flex items-center gap-12">
          
          {/* Image */}
          <div className="relative w-40 h-40">
            <Image
              src="/img01.png"
              alt="coding"
              fill
              className="rounded-full object-cover border-4 border-gray-300"
            />
          </div>

          {/* Details */}
          <div className="text-teal-300 space-y-6">

            <div className="flex items-center gap-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 text-teal-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7H3v12a2 2 0 002 2z" />
              </svg>
              <span>2021-05-12</span>
            </div>

            <div className="flex items-center gap-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 text-teal-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Somestreet 25, 12345 San Somewhereo</span>
            </div>

          </div>
        </div>
      </div>

      {/* Description */}
      <div className="flex justify-center mt-12">
        <p className="text-gray-700 text-center max-w-2xl">
          Everyone can learn to code! Yes, everyone! In this live event, 
          we are going to go through all the key basics and get you started 
          with programming as well.
        </p>
      </div>

    </div>
  );
}