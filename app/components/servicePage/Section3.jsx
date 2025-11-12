import Image from "next/image";
import React from "react";
import img1 from "../../../public/gallery1.png";
import img2 from "../../../public/gallery2.png";
import img3 from "../../../public/gallery3.png";
import img4 from "../../../public/gallery4.png";
import { FaArrowRight } from "react-icons/fa";

const Section3 = () => {
  return (
    <div className="bg-[#f9fafb] py-16 md:py-24 px-4">
      <div className="flex flex-col items-center justify-center text-center">
        {/* Title */}
        <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] text-[#1E2939]">
          Project Gallery
        </h2>
        <p className="text-sm sm:text-base md:text-lg font-normal text-[#4A5565] mt-2">
          Explore the visual journey of this remarkable project
        </p>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 md:mt-20 mb-10 md:mb-12 w-full max-w-[1400px]">
          {[img1, img2, img3, img4].map((image, i) => (
            <div key={i} className="relative w-full">
              <div className="absolute bg-[#0000003a] top-0 left-0 w-full h-full rounded-2xl"></div>
              <Image
                src={image}
                alt={`gallery-${i}`}
                className="rounded-2xl w-full h-auto object-cover"
                priority={i === 0}
              />
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <button className="cursor-pointer text-[#09231E] text-sm sm:text-base font-medium flex items-center justify-center gap-2 border-[#D1D5DC] border rounded-[40px] w-[120px] sm:w-[136px] h-10 sm:h-12 hover:bg-[#09231E] hover:text-white transition-all duration-300">
          Load More <FaArrowRight className="text-[14px] sm:text-[16px]" />
        </button>
      </div>
    </div>
  );
};

export default Section3;
