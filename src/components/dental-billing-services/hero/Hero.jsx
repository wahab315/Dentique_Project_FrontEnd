import Image from "next/image";

function Hero({ data }) {
  return (
    <section className="relative bg-[url(/imgs/dental-billing-bg.webp)] bg-center bg-cover bg-no-repeat min-h-[950px] flex justify-center items-center">
      {/* absolute elements */}
      <div className="rounded-[.6rem] bg-white shadow-md absolute -bottom-7 left-52 md:flex hidden gap-2 py-[1.2rem] px-[1.4rem] w-[17.8rem]">
        <span className="rounded-mb w-7 h-7 bg-[#AF7D44] flex items-center justify-center">
          <Image
            src="/icons/dental-billing/page.png"
            alt="Page"
            width={20}
            height={20}
            className="object-contain"
          />
        </span>
        <p className="text-[1.3rem] font-customNormal">Transparency</p>
      </div>
      {/* <div className="px-4 py-3 rounded-md bg-white shadow-md absolute bottom-12 left-[50%] translate-x-[-50%] md:flex hidden gap-2 items-center">
        <span className="rounded-mb w-7 h-7 bg-[#AF7D44] flex items-center justify-center">
          <Image
            src="/icons/dental-billing/heart.png"
            alt="Page"
            width={20}
            height={20}
            className="object-contain"
          />
        </span>
        <p className="text-sm font-semibold">Reconciliation</p>
      </div>
      <div className="px-4 py-3 rounded-md bg-white shadow-md absolute -bottom-3 right-52 md:flex hidden gap-2 items-center">
        <span className="rounded-mb w-7 h-7 bg-[#AF7D44] flex items-center justify-center">
          <Image
            src="/icons/dental-billing/money.png"
            alt="Page"
            width={20}
            height={20}
            className="object-contain"
          />
        </span>
        <p className="text-sm font-semibold">Timely Payments</p>
      </div> */}

      {/* Actual content */}

      <div className="max-w-[154.737rem] mt-[15rem] px-[2rem] mx-auto gap-[4rem] customeSm:gap-[8.9rem] flex lg:flex-row flex-col">
        <div className="lg:w-1/2 max-w-[72.2rem]">
          <h1 className="text-[5rem] customeSm:text-[6.409rem] customeSm:leading-[7.234rem] leading-[6.234rem] mb-[1.83rem] font-custom text-white">
            {data?.primaryHeading}
          </h1>
          <p className="text-[#ffffffab] text-[2.1rem] font-customNormal leading-[3.15rem]">
            {data?.primaryDescription}
          </p>
          <button className="py-[.915rem] px-[3.626rem] rounded-l-full rounded-r-full bg-white text-black flex gap-[1.4rem] items-center text-[1.31rem] font-customNormal mt-[5.432rem]">
            {data?.Btn?.label}
            <svg
              width="47"
              height="10"
              viewBox="0 0 47 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M46.1824 5.32747C46.4059 5.10401 46.4059 4.7417 46.1824 4.51823L42.5408 0.876629C42.3173 0.653163 41.955 0.653163 41.7316 0.876629C41.5081 1.1001 41.5081 1.46241 41.7316 1.68587L44.9685 4.92285L41.7316 8.15983C41.5081 8.3833 41.5081 8.74561 41.7316 8.96907C41.955 9.19254 42.3173 9.19254 42.5408 8.96907L46.1824 5.32747ZM0 5.49507H45.7778V4.35063H0V5.49507Z"
                fill="#222222"
              />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-[2.43rem] lg:w-1/2 max-w-[68.1rem]">
          <h1 className="py-[2.2rem] px-[3rem] customeSm:px-[4.7rem] text-[3.5rem] customeSm:text-[4.06rem] font-custom leading-[4.6rem] customeSm:leading-[5.075rem] rounded-[2.23rem] bg-[#FFFFFFCC]">
            {data?.secondaryHeading}
          </h1>

          <p className="bg-[#ffffff28] rounded-[2.23rem] py-[3.7rem] px-[3rem]  md:px-[4.7rem] text-[1.9rem] font-customNormal text-white">
            {data?.secondaryDescription}
          </p>
        </div>

        <div className="flex flex-col w-full gap-5 md:hidden">
          <div className="px-4 py-3 rounded-md bg-white shadow-md flex gap-[1.5rem] items-center">
            {/* Icon */}
            <span className="rounded-mb w-7 h-7 bg-[#AF7D44] flex items-center justify-center">
              <Image
                src="/icons/dental-billing/page.png"
                alt="Page"
                width={20}
                height={20}
                className="object-contain"
              />
            </span>
            <p className="text-[1.7rem]">Transparency</p>
          </div>
          <div className="px-4 py-3 rounded-md bg-white shadow-md flex gap-[1.5rem] items-center">
            {/* Icon */}
            <span className="rounded-mb w-7 h-7 bg-[#AF7D44] flex items-center justify-center">
              <Image
                src="/icons/dental-billing/heart.png"
                alt="Page"
                width={20}
                height={20}
                className="object-contain"
              />
            </span>
            <p className="text-[1.7rem]">Reconciliation</p>
          </div>
          <div className="px-4 py-3 rounded-md bg-white shadow-md flex gap-[1.5rem] items-center">
            {/* Icon */}
            <span className="rounded-mb w-7 h-7 bg-[#AF7D44] flex items-center justify-center">
              <Image
                src="/icons/dental-billing/money.png"
                alt="Page"
                width={20}
                height={20}
                className="object-contain"
              />
            </span>
            <p className="text-[1.7rem]">Timely Payments</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
