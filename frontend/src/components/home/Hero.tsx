"use client";

import React from "react";
import banner from "../../../public/images/home/banner.png";
import Image from "next/image";
import { Button } from "../ui/button";

const Hero = () => {
  return (
    <div className="relative w-full overflow-x-hidden py-4 md:py-6 md:px-2 lg:px-4 xl:px-8 2xl:px-16">
      <div className="relative w-full h-[60vh] sm:h-[60vh] md:h-[70vh] lg:h-[75vh] xl:h-[85vh] mx-auto lg:max-w-6xl lg:px-8">
        <Image
          src={banner}
          alt="Decentralized Freelancing Banner"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 80vw, (max-width: 1024px) 70vw, 1280px"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4 sm:px-6 md:px-8 lg:px-16">
        <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl  max-w-4xl leading-tight">
          Decentralized Freelancing Starts Here
        </h2>
        <p className="mt-2 md:mt-4 text-sm sm:text-base md:text-lg lg:text-xl max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl">
          Find the perfect talent or your next big opportunity on LevWork, the
          leading decentralized platform for freelancers and clients.
        </p>
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
          <Button
            className="text-sm sm:text-base px-6 sm:px-8 py-2 sm:py-3"
            size="lg"
          >
            Find Talent
          </Button>
          <Button
            variant="secondary"
            className="text-sm sm:text-base px-6 sm:px-8 py-2 sm:py-3"
            size="lg"
          >
            Post a Job
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
