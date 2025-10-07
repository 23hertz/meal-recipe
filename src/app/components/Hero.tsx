"use client";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="bg-[url('/hero.jpg')] relative bg-cover h-[200px] bg-center bg-cover flex flex-col justify-center items-center text-white ">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-center">
        <h2 className="text-4xl font-bold mb-2">Our Shop</h2>

        <div className="flex items-center justify-center space-x-2 text-sm">
          <h3 className="hover:text-yellow-400 cursor-pointer transition ">
            Home
          </h3>
          <span>{">"}</span>
          <h3 className="text-yellow-400">Shop</h3>
        </div>
      </div>
    </div>
  );
};

export default Hero;
