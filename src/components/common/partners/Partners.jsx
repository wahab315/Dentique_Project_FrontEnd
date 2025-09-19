import React from "react";
import Marquee from "react-fast-marquee";

export default function Partners() {
  return (
    <div className="parthners-shadow bg-white px-5 py-[80px] center flex-col xs:flex-row gap-10 justify-between items-center flex-wrap marquees shadow-lg">
      <Marquee
        className="flex gap-14 max-w-[1500px]"
        autoFill={true}
        loop={0}
        speed={200}
      >
        <div className="pr-[63px]">
          <img src="/icons/partner-1.svg" alt="Partner 1" />
        </div>
        <div className="pr-[63px]">
          <img src="/icons/partner-2.svg" alt="Partner 2" />
        </div>
        <div className="pr-[63px]">
          <img src="/icons/partner-3.svg" alt="Partner 3" />
        </div>
        <div className="pr-[63px]">
          <img src="/icons/partner-4.svg" alt="Partner 4" />
        </div>
        <div className="pr-[63px]">
          <img src="/icons/partner-5.svg" alt="Partner 5" />
        </div>
        <div className="pr-[63px]">
          <img src="/icons/partner-6.svg" alt="Partner 6" />
        </div>
      </Marquee>
    </div>
  );
}
