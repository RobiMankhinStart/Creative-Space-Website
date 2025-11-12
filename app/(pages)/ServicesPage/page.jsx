import Image from "next/image";
import React from "react";
import img1 from "../../../public/gallery1.png";
import img2 from "../../../public/gallery2.png";
import img3 from "../../../public/gallery3.png";
import img4 from "../../../public/gallery4.png";
import { FaArrowRight } from "react-icons/fa";
import Section3 from "@/app/components/servicePage/Section3";
import Section4 from "@/app/components/servicePage/Section4";
import Section5 from "@/app/components/servicePage/Section5";

const page = () => {
  return (
    <div>
      <Section3 />
      <Section4 />
      <Section5 />
    </div>
  );
};

export default page;
