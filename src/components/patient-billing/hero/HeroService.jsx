import Link from "next/link";

function HeroService({ data }) {
  return (
    <section className="bg-[url(/imgs/service-2-steps/hero-bg.png)] px-[2rem] py-[17.3rem] bg-cover bg-no-repeat bg-center flex flex-col items-center justify-center text-white">
      <h1 className="font-custom customeSm:text-[6.63rem] text-[5.2rem] leading-[10.595rem] text-center">
        {data?.heading}
      </h1>
      <p className="text-center max-w-[112.3rem] mt-[2.2rem] font-customNormal text-[2.52rem] leading-[3.78rem]">
        {data?.description}
      </p>
      <Link
        href={data?.btn?.link}
        className="mt-[5.214rem] rounded-[1rem] py-[2rem] px-[4.63rem] text-[2.291rem] font-customNormal border border-black text-black bg-[#F1F1F1]"
      >
        {data?.btn?.label}
      </Link>
    </section>
  );
}

export default HeroService;
