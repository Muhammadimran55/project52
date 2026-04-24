import React from "react";
import Image from "next/image";

const RoadBikePage = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between border p-6 rounded-lg shadow">
      {/* Text Left */}
      <div className="md:w-1/2">
        <h1 className="text-3xl font-bold mb-4">Road Bike</h1>
        <p>
          Lightweight and fast, designed for city rides and long-distance road
          trips.
        </p>
        <p className="text-blue-600 font-bold mt-4 text-xl">$700</p>
      </div>
      {/* Image Right */}
      <div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
        <Image
          src="/road-bike.jpg"
          alt="Road Bike"
          width={400}
          height={300}
          className="rounded-lg shadow"
        />
      </div>
    </div>
  );
};

export default RoadBikePage;
