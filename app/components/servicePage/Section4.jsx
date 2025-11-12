import Image from "next/image";
import React from "react";
import img from "../../../public/Ellipseperson.png";
import IconRight from "../../../public/IconRight.png";
import Icon from "../../../public/Icon.png";

const Section4 = () => {
  return (
    <div className="flex my-16 md:my-24 items-center justify-center px-4">
      <div className="w-full max-w-[1319px] relative bg-[#f5f8f5] py-10 md:py-12 rounded-3xl">
        {/* Decorative Icons */}
        <div className="absolute top-6 md:top-[7%] left-1/2  -translate-x-1/2 w-full justify-center flex gap-[74%] md:gap-[99%] lg:gap-[80%] px-6 md:px-16">
          <Image
            width={40}
            height={40}
            src={IconRight}
            alt="right icon"
            className="w-8 md:w-12"
          />
          <Image
            width={40}
            height={40}
            src={Icon}
            alt="left icon"
            className="w-8 md:w-12"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-8 justify-center items-center text-center px-4 md:px-12">
          <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl italic text-[#1E2939] max-w-[70%] md:max-w-[700px]">
            &quot;The team exceeded our expectations in every way. The attention
            to sustainability and modern design has created a residential
            complex that our clients absolutely love.&quot;
          </h3>

          {/* Person Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Image
              width={64}
              height={64}
              src={img}
              alt="personImg"
              className="w-12 sm:w-14 md:w-16"
            />
            <div className="flex flex-col text-center sm:text-left">
              <h2 className="text-[16px] sm:text-[18px] font-bold">
                Ahmed Hassan
              </h2>
              <p className="text-[#4A5565] text-sm sm:text-base font-normal">
                CEO, Green Valley Development Ltd.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section4;
