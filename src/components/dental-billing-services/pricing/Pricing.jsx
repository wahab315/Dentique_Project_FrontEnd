import Link from "next/link";

function Pricing({ data }) {
  return (
    <section className="bg-[url(/imgs/dental-billing/pricing-bg.png)] bg-cover bg-center bg-no-repeat flex flex-col gap-10 sm:gap-24 py-[6rem] customeSm:py-[12rem] px-5">
      <div className="flex items-center flex-col">
        <h2 className="max-w-[854px] px-[2rem] text-center font-custom text-[4.907rem] leading-[6.543rem]">
          {data?.heading}
        </h2>
        <p className="text-[#646a69b0] text-center mt-[2.2rem] max-w-[78rem] px-[4rem] font-custom text-[2.1rem] leading-[3.15rem]">
          {data?.description}
        </p>
      </div>
      <div className="max-w-[156.737rem] flex gap-[4.9rem] sm:gap-10 mx-auto justify-center flex-wrap lg:flex-nowrap">
        {data?.pricingCard?.map((item, key) => (
          <div
            className="sm:min-h-[58rem] gap-7 flex flex-col items-center justify-between bg-white rounded-[1rem] p-3 sm:p-7 w-full max-w-[477px]"
            key={key}
          >
            <div className="flex flex-col items-center gap-5">
              <span className="py-[.5rem] px-[3rem] uppercase text-[2.117rem] bg-[#af7d442a] rounded-l-full rounded-r-full text-center">
                {item.badge}
              </span>
              <div className="flex flex-col gap-1 items-center">
                <h4 className="text-3xl sm:text-[65px] leading-normal text-center font-bold">
                  {item.price}
                </h4>
                <h6 className="text-[#161C2D] text-[2.317rem] font-semibold text-center">
                  {item.tenure}
                </h6>
              </div>

              <p className="text-[#646A69] text-[2rem] font-customeLight leading-[3rem] text-center">
                {item.description}
              </p>
            </div>
            <Link
              className="sm:p-5 p-3 text-[2.317rem] bg-[#AF7D44] text-white w-full rounded-md text-center"
              href={item.btnLink}
            >
              {item.btnText}
            </Link>
          </div>
        ))}
      </div>
      <div className="max-w-[156.737rem] px-[2rem] mx-auto flex gap-10 sm:gap-24 w-full lg:flex-nowrap flex-wrap">
        <div className="max-w-[650px] flex gap-3 sm:gap-7 items-start">
          <svg
            width="42"
            height="42"
            viewBox="0 0 42 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="sm:min-w-[42px] min-w-[22px]"
          >
            <circle cx="20.7216" cy="20.7252" r="20.7216" fill="#AF7D44" />
            <path
              d="M19.0013 24.2965V23.6535C18.972 22.8671 19.1261 22.0842 19.4526 21.361C19.8706 20.626 20.4419 19.9797 21.1317 19.4616C21.9425 18.8703 22.6653 18.1773 23.2805 17.4017C23.5893 16.8964 23.7433 16.3192 23.7253 15.7352C23.7691 15.0234 23.4665 14.3318 22.9045 13.8594C22.2252 13.3788 21.3878 13.1443 20.5428 13.1981C19.8925 13.197 19.2445 13.271 18.613 13.4184C17.8656 13.6099 17.1428 13.8796 16.4578 14.2223L15.7188 12.6148C17.2418 11.842 18.9415 11.4372 20.6681 11.436C22.2648 11.436 23.5052 11.8092 24.3891 12.5554C25.3029 13.3676 25.7889 14.5242 25.7149 15.7112C25.7249 16.2308 25.6423 16.7482 25.4707 17.2415C25.3021 17.692 25.059 18.1141 24.7505 18.4918C24.1225 19.1777 23.4358 19.813 22.6975 20.3912C22.0481 20.8707 21.4835 21.4458 21.0252 22.0947C20.7279 22.6547 20.5877 23.2781 20.618 23.9047V24.2977L19.0013 24.2965Z"
              fill="white"
            />
            <circle cx="20.0072" cy="28.5848" r="1.42908" fill="white" />
          </svg>
          <div className="flex flex-col gap-2 sm:gap-5">
            <h6 className="font-custom text-[3rem] leading-[4.573rem]">
              {data?.pricingPoints[0].heading}
            </h6>
            <p className="text-[#646A69] font-customNormal text-[2.1rem] leading-[3.15rem]">
              {data?.pricingPoints[0].description}
            </p>
            <Link
              href={data?.pricingPoints[0].btnLink}
              className="text-[#AF7D44] text-xs sm:text-lg flex items-center gap-2 sm:gap-5 mt-1"
            >
              {data?.pricingPoints[0].btnName}
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="sm:w-[18px] w-[12px] h-auto"
              >
                <path
                  d="M9.62109 2.99994L16.2901 9.19261L9.62109 15.3853"
                  stroke="#AF7D44"
                  strokeWidth="2.85816"
                  strokeLinecap="square"
                  strokeLinejoin="bevel"
                />
                <path
                  d="M2 8.93731H15.3381"
                  stroke="#AF7D44"
                  strokeWidth="2.85816"
                  strokeLinecap="square"
                  strokeLinejoin="bevel"
                />
              </svg>
            </Link>
          </div>
        </div>
        <div className="max-w-[650px] flex gap-3 sm:gap-7 items-start">
          <svg
            width="42"
            height="42"
            viewBox="0 0 42 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="sm:min-w-[42px] min-w-[22px]"
          >
            <circle cx="20.7216" cy="20.7252" r="20.7216" fill="#AF7D44" />
            <path
              d="M19.0013 24.2965V23.6535C18.972 22.8671 19.1261 22.0842 19.4526 21.361C19.8706 20.626 20.4419 19.9797 21.1317 19.4616C21.9425 18.8703 22.6653 18.1773 23.2805 17.4017C23.5893 16.8964 23.7433 16.3192 23.7253 15.7352C23.7691 15.0234 23.4665 14.3318 22.9045 13.8594C22.2252 13.3788 21.3878 13.1443 20.5428 13.1981C19.8925 13.197 19.2445 13.271 18.613 13.4184C17.8656 13.6099 17.1428 13.8796 16.4578 14.2223L15.7188 12.6148C17.2418 11.842 18.9415 11.4372 20.6681 11.436C22.2648 11.436 23.5052 11.8092 24.3891 12.5554C25.3029 13.3676 25.7889 14.5242 25.7149 15.7112C25.7249 16.2308 25.6423 16.7482 25.4707 17.2415C25.3021 17.692 25.059 18.1141 24.7505 18.4918C24.1225 19.1777 23.4358 19.813 22.6975 20.3912C22.0481 20.8707 21.4835 21.4458 21.0252 22.0947C20.7279 22.6547 20.5877 23.2781 20.618 23.9047V24.2977L19.0013 24.2965Z"
              fill="white"
            />
            <circle cx="20.0072" cy="28.5848" r="1.42908" fill="white" />
          </svg>
          <div className="flex flex-col gap-2 sm:gap-5">
            <h6 className="font-custom text-[3rem] leading-[4.573rem]">
              {data?.pricingPoints[1].heading}
            </h6>
            <p className="text-[#646A69] font-customNormal text-[2.1rem] leading-[3.15rem]">
              {data?.pricingPoints[1].description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
