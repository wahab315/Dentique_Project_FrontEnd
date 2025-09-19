import Image from "next/image";
import imageResolver from "../../../utils/image-resolver";

function Hero({ data }) {
  return (
    <section className="relative z-10 text-white flex flex-col items-center justify-center py-[17rem] px-[2rem]">
      <Image
        src={imageResolver(data?.banner).path}
        alt="Frequently Asked Questions"
        fill
        className="-z-10 object-cover"
      />
      <h1 className="text-center text-[5.2rem] customeSm:text-[7.5rem] leading-[6.2rem] customeSm:leading-[9.7rem] font-semibold max-w-[98rem]">
        {data?.heading}
      </h1>
      <p className="text-[2.709rem] mt-[4.5rem] leading-[3.725rem] font-customNormal text-center max-w-[105rem]">
        {data?.description}
      </p>
    </section>
  );
}

export default Hero;
