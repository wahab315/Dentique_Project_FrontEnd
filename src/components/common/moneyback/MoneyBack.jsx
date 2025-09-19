import imageResolver from "../../../utils/image-resolver";
import Image from "next/image";

function MoneyBack({ data }) {
  return (
    <section className="min-h-[90rem] bg-[#AF7D44] grid md:grid-cols-2 text-white md:gap-10">
      {/* right side */}
      <div className="flex justify-center items-center relative order-2 md:order-1 h-[400px] sm:h-[600px] md:h-auto z-10">
        <Image
          src={imageResolver(data?.bannerImg1).path}
          className="object-cover -z-10 object-right-top"
          alt="img"
          fill
        />
      </div>
      {/* left side */}
      <div className="py-[100px] max-w-[67.4rem] px-[2rem] flex flex-col md:items-start items-center justify-center order-1 md:order-2 relative z-10">
        <h2 className="text-[4rem] customeSm:text-[6.453rem] font-custome leading-[5.2rem] customeSm:leading-[7.7rem] mb-[2.8rem]">
          {data?.title}
        </h2>
        <p className="text-[2.1rem] font-customNormal leading-[3.1rem]">
          {data?.description}
        </p>
        <a
          href={data?.Btn?.link}
          className="text-[#414141] mt-[4rem] py-[2.175rem] px-[5.932rem] text-[2.373rem] font-semibold bg-white rounded-[.8rem]"
        >
          {data?.Btn?.label}
        </a>
        <div className="absolute sm:block hidden -z-20 w-[60%] h-full top-20 right-2">
          <Image
            src={imageResolver({ data: data?.bannerImg2.data[0] }).path}
            className="object-contain object-right-top h-auto"
            alt="img"
            fill
          />
        </div>
      </div>
    </section>
  );
}

export default MoneyBack;
