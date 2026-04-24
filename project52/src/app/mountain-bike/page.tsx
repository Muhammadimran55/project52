import React from "react";
import Image from "next/image";

const MountainBikePage = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between border p-6 rounded-lg shadow">
      {/* Text Left */}
      <div className="md:w-1/2">
        <h1 className="text-3xl font-bold mb-4">Mountain Bike</h1>
        <p>
          Built with a strong frame and durable tires, this mountain bike is
          perfect for rough terrains and adventurous rides.
        </p>
        <p className="text-blue-600 font-bold mt-4 text-xl">$500</p>
      </div>
      {/* Image Right */}
      <div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
        <Image
          src="/mountain-bike.jpg"
          alt="Mountain Bike"
          width={400}
          height={300}
          className="rounded-lg shadow"
        />
      </div>
    </div>
  );
};

export default MountainBikePage;
