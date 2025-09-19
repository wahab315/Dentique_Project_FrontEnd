import Link from "next/link";

function HeroService({ data }) {
  return (
    <section className="bg-[url(/imgs/service-3-steps/hero-bg.png)] pt-[18.1rem] pb-[16.4rem] px-[2rem] bg-cover bg-no-repeat bg-center flex flex-col items-center justify-center text-white">
      <h1 className="font-custom text-[5.3rem] customeSm:text-[6.63rem] leading-[6.1rem]  customeSm:leading-[7.8rem] lg:text-[7.63rem] text-center">
        {data?.heading}
      </h1>
      <p className="text-[2.52rem] mt-[2.2rem] mb-[5.2rem] leading-[3.78rem] font-customNormal max-w-[115rem] text-center">
        {data?.description}
      </p>
      <Link
        href={data?.btn?.link}
        className="border rounded-[.7rem] px-[4.6rem] py-[2.3rem] font-customNormal text-[2.291rem] border-black text-black bg-[#F1F1F1]"
      >
        {data?.btn?.label}
      </Link>
    </section>
  );
}

export default HeroService;
