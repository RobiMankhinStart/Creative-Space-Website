import Image from "next/image";
import React from "react";
import img1 from "../../../public/ImageWithFallback1.png";
import img2 from "../../../public/ImageWithFallback2.png";
import img3 from "../../../public/ImageWithFallback3.png";

import { FaArrowRight } from "react-icons/fa";

const Section5 = () => {
  return (
    <div className="bg-[#f9fafb] py-[100px]">
      <div className="mainDiv flex flex-col items-center justify-center">
        <h2 className="font-bold text-[48px]">Related Projects</h2>
        <p className="text-[18px] font-normal text-[#4A5565]">
          Discover more projects in the residential category{" "}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 mt-20 mb-12">
          <div className="relative w-[424px] h-[380px] rounded-2xl ">
            <div className="absolute z-20 bottom-4 left-4 w-full  ">
              <h2 className="font-semibold text-[24px] text-white">
                Horizon Commercial Complex
              </h2>
              <p className="text-[16px] font-normal text-[#D1D5DC]">
                Chattogram
              </p>
            </div>
            <Image
              src={img1}
              width={424}
              //   height={380}
              alt="pic"
              className="rounded-2xl"
            />
          </div>
          <div className="relative w-[424px] h-[380px] rounded-2xl">
            <div className="absolute z-20 bottom-4 left-4 w-full  ">
              <h2 className="font-semibold text-[24px] text-white">
                Horizon Commercial Complex
              </h2>
              <p className="text-[16px] font-normal text-[#D1D5DC]">
                Chattogram
              </p>
            </div>
            <Image src={img2} width={424} alt="pic" className="rounded-2xl" />
          </div>
          <div className="relative w-[424px] h-[380px] rounded-2xl">
            <div className="absolute z-20 bottom-4 left-4 w-full  ">
              <h2 className="font-semibold text-[24px] text-white">
                Horizon Commercial Complex
              </h2>
              <p className="text-[16px] font-normal text-[#D1D5DC]">
                Chattogram
              </p>
            </div>
            <Image src={img3} width={424} alt="pic" className="rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section5;
