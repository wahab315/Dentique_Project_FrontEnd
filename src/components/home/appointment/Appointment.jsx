import imageResolver from "../../../utils/image-resolver";
import Image from "next/image";

function Appointment({ data }) {
  return (
    <section className="min-h-[145rem] w-full flex md:flex-row flex-col items-center justify-end relative mt-[-2rem]">
      {/* Image */}
      <div className="md:w-[50%] w-[100%] relative pb-5 h-full md:min-h-[143rem] min-h-[65rem]">
        <Image
          src={imageResolver(data?.leftImg).path}
          alt=""
          fill
          className="object-cover object-center w-full h-full shadow-2xl"
        />
      </div>
      {/* Section Text */}
      <div className="relative sm:min-h-[145rem] h-full md:w-1/2 w-[100%] z-10 flex flex-col mt-[1.5rem] gap-[1.6rem] lg:gap-[2.6rem] justify-center items-center py-[7rem] lg:py-[0rem] px-[2rem] customeSm:px-[8rem]">
        <Image
          src={imageResolver(data?.rightImg).path}
          alt=""
          fill
          className="object-cover -z-10 bg-white"
        />

        <h2 className="text-[4.2rem] lg:text-[6.2rem] font-semibold">
          {data?.title}
        </h2>
        <div className="flex flex-col w-full">
          {data?.steps?.map((item, index) => (
            <div
              key={index}
              className={`relative pl-16 sm:pl-28 border-l-2 ${
                index !== 0 ? "border-gray-200" : "border-gray-200"
              } flex flex-col items-start gap-[1rem] sm:gap-8 pb-[3rem] lg:pb-[5rem] pt-[1.4rem]`}
            >
              <Image
                src={imageResolver(item.icon).path}
                alt={item.title}
                width={72}
                height={72}
                className="object-contain sm:max-w-[7.2rem] max-w-[4.5rem]"
              />
              <h3 className="font-semibold text-[3rem] lg:text-[3.437rem] ml-[2rem]">
                {item.title}
              </h3>
              <span className="absolute sm:left-14 mr-[2rem] customeSm:mr-[0rem] mt-[.9rem] text-[2rem] left-7 sm:top-[12.4rem] top-[7rem]">
                {"0" + (index + 1).toString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Appointment;
