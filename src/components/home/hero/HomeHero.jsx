import Image from "next/image";
import HeroForm from "./HeroForm";
import imageResolver from "../../../utils/image-resolver";

function HomeHero({ data }) {
  return (
    <section>
      <div className="max-w-[156.737rem] px-[2rem] mx-auto flex lg:flex-row flex-col justify-between pt-[9.667rem]">
        <div className="lg:max-w-[96.7rem] lg:items-start lg:justify-start lg:text-start max-w-full flex items-start justify-center flex-col text-center">
          <h1 className="font-[500] leading-[5.5rem] customeXs:leading-[7.555rem] customeLg:leading-[9.555rem] text-[4rem] customeXs:text-[5rem] customeLg:text-[6.5rem] text-[#2A2A2A]">
            {data?.title}
          </h1>
          <div className="flex items-center justify-center pt-5 customeSm:flex-row flex-col lg:justify-start w-full gap-[1rem] customeSm:gap-[3rem] customeLg:gap-[6rem] mt-[3.05rem] mb-[6.57rem]">
            {data?.specialty?.map((item, index) => (
              <div className="flex items-center gap-3 md:pt-0" key={index}>
                <svg
                  width="32"
                  height="33"
                  viewBox="0 0 32 33"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="md:w-[32px] w-[15px]"
                >
                  <circle cx="15.8272" cy="16.5" r="15.8272" fill="#EDCF77" />
                  <path
                    d="M8.49512 15.5975L13.6841 20.7864L23.1595 12.2134"
                    stroke="white"
                    strokeWidth="2.63786"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <p className="text-[2.11rem]">{item?.point}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="z-20 flex items-center justify-center">
          <HeroForm />
        </div>
      </div>
      <div className="mt-[-12rem]">
        <Image
          src={imageResolver(data?.heroImg).path || "/"}
          alt="Hero Background"
          width={1949}
          height={797}
          className="object-cover max-h-[82rem] w-full h-auto"
        />
      </div>
      <p className="uppercase px-[2rem] text-[2.2rem] customeSm:text-[3rem] lg:text-[3.7rem] py-[3.6rem] mt-[-2rem] w-full text-center text-white bg-black">
        {data?.bottomHeadLine}
      </p>
    </section>
  );
}

export default HomeHero;
