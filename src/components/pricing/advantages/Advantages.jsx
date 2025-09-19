"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function Advantages({ data }) {
  const [index, setIndex] = useState(0);
  return (
    <section className="max-w-[156.737rem] px-[4rem] mx-auto py-[10rem] customeSm:py-[15rem] flex gap-[6rem] customeSm:gap-[7.2rem] items-center lg:flex-row flex-col">
      <Image
        src="/imgs/advantages-img.webp"
        alt="advantages"
        width={758}
        height={676}
        className="object-cover lg:w-1/2"
      />
      <div className="lg:w-1/2">
        <div className="">
          <h1 className="font-customNormal text-[3.6rem] customeSm:text-[4.503rem] leading-[5rem] customeSm:leading-[6rem]">
            {data?.heading}
          </h1>
          <p className="font-customNormal text-[2.1rem] leading-[3.15rem] mt-[2.414rem] mb-[7.242rem] text-[#646A69]">
            {data?.description}
          </p>
        </div>
        <div>
          <div className="flex">
            <button
              onClick={() => setIndex(0)}
              className={`font-customNormal text-[1.7rem] leading-[2.4rem] text-center w-full flex justify-center items-center pb-5 border-b-2 ${
                index === 0 ? "border-black" : "border-gray-200"
              }`}
            >
              {data?.points[0].heading}
            </button>
            <button
              onClick={() => setIndex(1)}
              className={`font-customNormal text-[1.7rem] leading-[2.4rem] text-center w-full flex justify-center items-center pb-5 border-b-2 ${
                index === 1 ? "border-black" : "border-gray-200"
              }`}
            >
              {data?.points[1].heading}
            </button>
            <button
              onClick={() => setIndex(2)}
              className={`font-customNormal text-[1.7rem] leading-[2.4rem] text-center w-full flex justify-center items-center pb-5 border-b-2 ${
                index === 2 ? "border-black" : "border-gray-200"
              }`}
            >
              {data?.points[2].heading}
            </button>
          </div>
          <p className="font-customNormal mt-[3.1rem] mb-[6rem] text-[2.1rem] leading-[3.15rem] text-[#646A69]">
            {data?.points[index].description}
          </p>
        </div>
        <Link
          href={data?.btn?.link}
          className="flex items-center text-[1.654rem] font-customNormal leading-[2.366rem] gap-[2rem] mt-[5rem]"
        >
          {data?.btn?.label}
          <svg
            width="17"
            height="17"
            viewBox="0 0 13 13"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.04688 11.4443L11.5088 0.982422M11.5088 0.982422V11.0259M11.5088 0.982422H1.46536"
              stroke="black"
              strokeWidth="1.20714"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}

export default Advantages;
