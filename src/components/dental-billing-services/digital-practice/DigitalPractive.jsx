import imageResolver from "../../../utils/image-resolver";
import Image from "next/image";

function DigitalPractive({ data }) {
  return (
    <section className="max-w-[156.737rem] px-[2rem] my-[10rem] customeSm:my-[18.3rem] mx-auto flex justify-between items-center sm:gap-24 gap-[0rem] lg:flex-row flex-col-reverse">
      <div className="lg:max-w-[630px] mt-[5rem] lg:mt-[0rem] flex flex-col gap-3 sm:gap-6">
        <h3 className="font-custom text-[3.5rem] customeSm:text-[4rem] leading-[5rem] lg:text-[5rem] customeSm:leading-[6.2rem] text-[#3E3E3E]">
          {data?.heading}
        </h3>
        <p className="text-[#3e3e3e7a] font-customNormal text-[2.129rem] leading-[3.194rem]">
          {data?.description}
        </p>
        <a
          href={data?.Btn[0]?.link}
          className="w-fit text-[2.195rem] py-[2.585rem] px-[3.874rem] leading-[2.195rem] font-custom rounded-l-full rounded-r-full bg-[#AF7D44] text-white mt-6"
        >
          {data?.Btn[0]?.label}
        </a>
      </div>
      <Image
        src={imageResolver(data?.banner).path}
        alt="Digital Empowerment"
        width={730}
        height={580}
        className="object-cover w-full lg:w-1/2"
      />
    </section>
  );
}

export default DigitalPractive;
