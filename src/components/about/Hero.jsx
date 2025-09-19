import imageResolver from "../../utils/image-resolver";
import Image from "next/image";

export default function Hero({ data }) {
  return (
    <section className="relative pt-10 sm:pt-[20rem] overflow-hidden">
      <div className="absolute right-0 top-0 md:top-[8.5rem] w-full md:max-w-[70%] h-full z-0">
        <Image
          src={imageResolver(data?.banner).path}
          alt="about hero"
          fill
          className="object-cover"
        />
      </div>
      <div className="max-w-[130rem] px-4 mx-auto relative z-10 pb-10 sm:pb-[13.5rem]">
        <div className="max-w-[58rem] about-pop-up-shadow">
          <div className="p-5 sm:p-10 lg:p-[6rem] xl:p-[6.5rem] bg-[#FFFFFFCC]">
            <div className="center gap-3">
              <Image
                src="/icons/service-icon.svg"
                alt="icon"
                width={30}
                height={30}
              />
              <h2 className="text-[#3E3E3E] text-[2.19rem] font-bold uppercase">
                About Us
              </h2>
            </div>
            <h1 className="font-[600] text-[3.69rem] text-[#2B4448] mt-3 mb-5 uppercase">
              {data?.heading}
            </h1>
            <p className="leading-normal text-[1.9rem] xl:text-[2.1rem] text-[#646A69]">
              {data?.description}
            </p>
          </div>
          <a
            href={data?.Btn?.link}
            className="center py-5 text-[1.6rem] sm:text-[2rem] uppercase bg-[#AF7D44] text-white justify-center text-center"
          >
            {data?.Btn?.label}
          </a>
        </div>
      </div>
    </section>
  );
}
