"use client";
import { useState } from "react";
import ServicesPricing from "../pricing/ServicesPricing";
import Link from "next/link";

function HeroPricing({ data }) {
  const [index, setIndex] = useState("insurance-processing-pricing");
  const servicesTabs = [
    {
      name: "Insurance Processing",
      link: "insurance-processing-pricing",
    },
    {
      name: "Insurance Verification",
      link: "insurance-verification",
    },
    {
      name: "Patient Billing",
      link: "patient-billing",
    },
  ];
  return (
    <>
      <section className=" pt-[20rem] pb-[12rem] bg-[url(/imgs/pricing-bg.webp)] bg-center bg-cover bg-no-repeat text-white flex flex-col justify-center items-center">
        <div className="max-w-[156.737rem] px-[4rem] mx-auto w-full">
          <div className="">
            <h1 className="max-w-[80rem] text-[5rem] customeSmt:text-[6rem] font-custom leading-[6.5rem] customeSmt:leading-[7.5rem]">
              {data?.heading}
            </h1>
            <p className="max-w-[62rem] mt-[3.4rem] mb-[9.7rem] text-[2.1rem] font-customNormal leading-[3.15rem]">
              {data?.description}
            </p>
          </div>
          <div className="flex md:flex-row flex-col gap-[3.5rem] justify-between items-center">
            {servicesTabs?.map((item, key) => (
              <Link
                href="#pricing-service"
                onClick={() => setIndex(item.link)}
                className={`p-[2.5rem] rounded-lg gap-5 flex flex-col w-full ${
                  key === 0
                    ? "bg-[#313131] text-white"
                    : key === 1
                      ? "bg-[#AF7D44] text-white"
                      : "bg-[#D3D3D3] text-black"
                }`}
                key={key}
              >
                <h1 className="font-customNormal text-[3.2rem] customeSm:text-[4rem]  leading-[5.2rem]">
                  {item.name}
                </h1>
                <button className="text-[2rem] font-customNormal flex gap-[1.2rem] items-center">
                  Learn More
                  <svg
                    width="19"
                    height="18"
                    viewBox="0 0 19 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2.23828 9H16.8506"
                      stroke={`${key === 2 ? "black" : "white"}`}
                      strokeWidth="2.50497"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.54688 1.69385L16.853 9L9.54688 16.3062"
                      stroke={`${key === 2 ? "black" : "white"}`}
                      strokeWidth="2.50497"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ServicesPricing index={index} />
    </>
  );
}

export default HeroPricing;
