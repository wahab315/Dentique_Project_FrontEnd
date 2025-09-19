import imageResolver from "../../../utils/image-resolver";
import Image from "next/image";

function Hero({ data }) {
  return (
    <section className="relative z-10 flex flex-col items-center justify-center text-white py-[13rem] px-[4rem]">
      <Image
        src={imageResolver(data?.banner).path}
        fill
        alt="Contact dentique"
        className="object-cover bg-black -z-10"
      />
      <div>
        <h1 className="text-center font-semibold text-[5.5rem] customeSm:text-[6.4rem] leading-[6.4rem] customeSm:leading-[8.4rem]">
          {data?.heading}
        </h1>

        <h3 className="text-center font-customNormal text-[4rem] customeSm:text-[5rem] leading-[6.4rem] mt-[1.3rem] mb-[3rem]">
          {data?.subheading}
        </h3>
      </div>
      <p className="text-center max-w-[105rem] font-customNormal text-[2.709rem] leading-[3.725rem]">
        {data?.deacription}
      </p>
      <a
        href={data?.btn?.link}
        className="text-[1.8rem] py-[1.5rem] px-[6.7rem] mt-[4rem] font-custom leading-[2.7rem] rounded-[.8rem] border border-white"
      >
        {data?.btn?.label}
      </a>
    </section>
  );
}

export default Hero;
