import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-8">
        Welcome to Cycle Store
      </h1>

      {/* Mountain Bike Section */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 border p-6 rounded-lg shadow">
        {/* Text Left */}
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold">Mountain Bike</h2>
          <p className="mt-2">
            Strong and durable mountain bike, perfect for off-road adventures.
          </p>
          <p className="text-blue-600 font-bold mt-3 text-xl">$500</p>
        </div>
        {/* Image Right */}
        <div className="md:w-1/2 flex justify-center mt-4 md:mt-0">
          <Image
            src="/mountain-bike.jpeg"
            alt="Mountain Bike"
            width={350}
            height={250}
            className="rounded-lg shadow"
          />
        </div>
      </div>

      {/* Road Bike Section */}
      <div className="flex flex-col md:flex-row items-center justify-between border p-6 rounded-lg shadow">
        {/* Text Left */}
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold">Road Bike</h2>
          <p className="mt-2">
            Lightweight road bike designed for speed and long-distance rides.
          </p>
          <p className="text-blue-600 font-bold mt-3 text-xl">$700</p>
        </div>
        {/* Image Right */}
        <div className="md:w-1/2 flex justify-center mt-4 md:mt-0">
          <Image
            src="/road-bike.jpeg"
            alt="Road Bike"
            width={350}
            height={250}
            className="rounded-lg shadow"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
