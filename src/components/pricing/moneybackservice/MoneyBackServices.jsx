import Link from "next/link";

function MoneyBackServices({ data }) {
  return (
    <section className="max-w-[156.737rem] px-[4rem] mx-auto flex flex-col">
      <div className="flex md:flex-row flex-col gap-[3.7rem] customeSm:gap-[5rem] justify-between">
        <h3 className="text-[4.1rem] customeSm:text-[5rem] lg:text-[5.407rem] font-semibold leading-[5.3rem] lg:leading-[8rem] text-black lg:w-1/2">
          We Are Here to Make Dental Billing Complexities Easier for You!
        </h3>
        <div className="text-[#666666] lg:w-1/2">
          <p className="font-customNormal text-[2rem] leading-[3rem] mb-[2rem]">
            {data?.servicePara1}
          </p>
          <p className="font-customNormal text-[2rem] leading-[3rem]">
            {data?.servicePara2}
          </p>
        </div>
      </div>

      <div className="bg-[url(/imgs/offer.webp)] my-[14rem] py-[14rem] customeSm:py-[18rem] px-[3rem] customeSm:px-[10rem] bg-cover bg-center bg-no-repeat">
        <p className="max-w-[56rem] text-[2.1rem] leading-[3.15rem] mb-[6.8rem] font-customNormal text-white">
          {data?.servicePara3}
        </p>
        <Link
          href={data?.btn?.link}
          className="font-customNormal py-[1.73rem] px-[8rem] text-[1.8rem] leading-[4.362rem] rounded-[1rem] bg-[#AF7D44] text-white"
        >
          {data?.btn?.label}
        </Link>
      </div>
    </section>
  );
}

export default MoneyBackServices;
