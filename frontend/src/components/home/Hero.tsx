import React from "react";
import banner from "../../../public/images/home/banner.png";
import Image from "next/image";
import { Button } from "../ui/button";

const Hero = () => {
  return (
    <div className="relative py-8 px-24 overflow-x-clip">
      <Image
        src={banner}
        alt="Banner Image"
        className="w-full h-auto object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center text-white text-center px-8">
        <h2 className="font-bold text-5xl">
          Decentralized Freelancing Starts Here
        </h2>
        <p className="mt-4 max-w-2xl">
          Find the perfect talent or your next big opportunity on LevWork, the
          leading decentralized platform for freelancers and clients.
        </p>
        <div className="mt-8">
          <Button className="mr-4" size="lg">
            Find Talent
          </Button>
          <Button variant="secondary" size="lg">
            Post a Job
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;