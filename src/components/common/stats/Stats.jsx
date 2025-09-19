import imageResolver from "../../../utils/image-resolver";
import Image from "next/image";

function Stats({ data }) {
  return (
    <section className="flex flex-col">
      {/* above section */}
      <div className="bg-[#1E1E1E] px-[2rem] py-[14rem] flex justify-center items-center text-white">
        <div className="max-w-[156.737rem] mx-auto lg:border-b border-white lg:grid lg:grid-cols-2 flex flex-col gap-10 lg:gap-0 lg:items-stretch items-center">
          {/* Text Portion */}
          <div className="flex flex-col gap-10 lg:row-span-2 lg:pt-11 lg:pb-24 lg:pr-24 sm:pr-10">
            <h2 className="text-[3.8rem] customeSm:text-[5.5rem] leading-[5.2rem] customeSm:leading-[6.8rem] ">
              {data?.title}
            </h2>
            <p className="text-[2rem] text-[#EAEAEA] opacity-40">
              {data?.description}
            </p>
          </div>

          <div className="lg:pt-0 pt-10 lg:border-l flex items-center gap-[4rem]">
            <div className="flex flex-col items-center ml-[0rem] lg:ml-[8rem] mr-[2.7rem] hidden customeSm:block">
              <h3 className="text-[10.678rem] font-customNormal leading-[11.9rem]">
                {data?.experience}
              </h3>
              <p className="text-[4.1rem]">Years</p>
            </div>

            <div className="flex flex-col sm:gap-3">
              <h4 className="font-bold text-[3.2rem]">
                {data?.experienceTitle}
              </h4>
              <p className="text-[2rem] text-[#EAEAEA] opacity-40">
                {data?.experienceDescription}
              </p>
            </div>
          </div>
          <div className="lg:pt-0 pt-10 lg:border-l border-t flex justify-center items-center gap-[4rem]">
            <div className="flex flex-col items-center ml-[0rem] lg:ml-[8rem] hidden customeSm:block">
              <h3 className="text-[10.678rem] font-customNormal leading-[11.9rem]">
                {data?.customerSatisfactionRate}
              </h3>
              <p className="text-[4.1rem]">Percent</p>
            </div>

            <div className="flex flex-col sm:gap-3">
              <h4 className="font-bold text-[3.2rem]">{data?.customertitle}</h4>
              <p className="text-[2rem] text-[#EAEAEA] opacity-40">
                {data?.customerDescription}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative">
        <Image
          src={imageResolver(data?.banner).path}
          alt="Video Link"
          width={1922}
          height={844}
          className="object-cover max-h-[84.4rem] w-full h-auto"
        />
        {/* <Image
          src="/imgs/state-play-button.png"
          alt="Video Link"
          width={450}
          height={450}
          className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] object-contain md:max-h-[450px] md:max-w-[450px] max-h-[100px] max-w-[100px] w-full h-auto"
        /> */}
      </div>
    </section>
  );
}

export default Stats;
