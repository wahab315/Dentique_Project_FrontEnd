import { fetchPricingData } from "../../../utils/fetch-pricing";
import Link from "next/link";
import { useEffect, useState } from "react";

function ServicesPricing({ index }) {
  const [service, setService] = useState(index);

  useEffect(() => {
    fetchPricingData(index).then((data) => setService(data));
  }, [index]);

  return (
    <section
      id="pricing-service"
      className="bg-[url(/imgs/service-pricing-bg.webp)] pt-[11.4rem] bg-cover bg-center bg-no-repeat"
    >
      <div className="flex flex-col justify-center text-center items-center max-w-[92.6rem] px-[4rem] mx-auto mb-[9rem]">
        <h1 className="font-custom text-[4.3rem] customeSm:text-[4.97rem] leading-[5.5rem] customeSm:leading-[6.53rem] mb-[3.2rem]">
          {service?.heading}
        </h1>
        <p className="font-customNormal text-[2rem] leading-[3rem]">
          {service?.description}
        </p>
      </div>
      <div className="max-w-[156.737rem] px-[4rem] pb-[10rem] mx-auto gap-[3rem] flex justify-center flex-wrap lg:flex-nowrap">
        {service?.pricingCard?.map((item, key) => (
          <div
            className="gap-7 flex items-center flex-col justify-between pt-[3.378rem] px-[1.8rem] pb-[1.6rem] bg-white rounded-[1rem] w-full"
            key={key}
          >
            <div className="flex flex-col gap-1 items-center">
              <span className="py-[.4rem] px-[3rem] uppercase text-[1.7rem] font-semibold bg-[#af7d4417] rounded-l-full rounded-r-full text-center mb-[2.789rem]">
                {item.badge}
              </span>
              <h4 className="text-[4.84rem] leading-[5rem] font-semibold text-center">
                {item.price}
              </h4>
              {item.tenure !== null && (
                <h6 className="font-semibold text-[1.7rem] leading-[2.902rem] text-center">
                  {item.tenure}
                </h6>
              )}
              {item.tenure1 !== null && (
                <h6 className="text-gray-500 text-center font-semibold text-[1.7rem] leading-[2.902rem]">
                  {item.tenure1}
                </h6>
              )}
              {item.tenure2 !== null && (
                <h6 className="text-gray-500 text-center font-semibold text-[1.7rem] leading-[2.902rem]">
                  {item.tenure2}
                </h6>
              )}
              {item.collection !== null && (
                <div className="items-center justify-center flex text-lg gap-1 text-center">
                  <span className="text-red-500 text-[1.8rem]">*</span>
                  <p className="text-[1.851rem] font-custom leading-[3.4rem]">
                    {item.collection}
                  </p>
                </div>
              )}
            </div>
            <div className="flex flex-col items-center gap-7 w-full">
              {item.description !== null && item?.description?.length !== 0 && (
                <div className="min-h-[150px] flex items-center justify-center">
                  <p className="text-gray-400 text-[1.5rem] font-semibold leading-[2.25rem] text-center">
                    {item.description}
                  </p>
                </div>
              )}
              {item.details !== null && item?.details?.length !== 0 && (
                <p className="text-[1.5rem] font-custom leading-[2.25rem] text-center">
                  <strong className="text-[#dfa869]">Please Note: </strong>{" "}
                  {item.details}
                </p>
              )}
              {item.points !== null && item.points.length !== 0 && (
                <div className="w-full flex flex-col gap-2 mb-[2rem] mt-[1rem]">
                  {item?.points?.map((pt, index) => (
                    <div
                      key={index}
                      className="w-full flex items-center gap-2 text-[10px]"
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 13 13"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M6.16012 0.193848C2.87733 0.193848 0.191406 2.87977 0.191406 6.16256C0.191406 9.44535 2.87733 12.1313 6.16012 12.1313C9.44291 12.1313 12.1288 9.44535 12.1288 6.16256C12.1288 2.87977 9.44291 0.193848 6.16012 0.193848ZM4.96638 9.14692L1.98202 6.16256L2.82361 5.32097L4.96638 7.45777L9.49663 2.92752L10.3382 3.77508L4.96638 9.14692Z"
                          fill="black"
                        />
                      </svg>
                      <p>{pt.point}</p>
                    </div>
                  ))}
                </div>
              )}
              <Link
                className="bg-[#AF7D44] text-[1.7rem] py-[1.7rem] text-white w-full rounded-md text-center"
                href={item.link || "/"}
              >
                Start Today
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="max-w-[156.737rem] px-[4rem] mx-auto flex gap-[5rem] w-full lg:flex-nowrap flex-wrap">
        <div className="flex gap-3 sm:gap-7 items-start lg:w-1/2">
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
              Dental Solutions Tailored to your practice
            </h6>
            <p className="text-[#646A69] font-customNormal text-[2.1rem] leading-[3.15rem]">
              {
                "We understand that each dental practice has unique billing needs.That is why we offer customized pricing options based on thespecific requirements of your practice. Whether you needadditional support for credentialing, collections, or any otherbilling-related services, we'll work with you to create a tailoredsolution that fits your budget."
              }
            </p>
            <Link
              href="/"
              className="text-[#AF7D44] text-[1.7rem] font-custom flex items-center gap-[2rem] mt-1"
            >
              Learn More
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

        <div className="flex gap-3 sm:gap-7 items-start lg:w-1/2">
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
              Additional Services for Flexible Add-Ons
            </h6>
            <p className="text-[#646A69] font-customNormal text-[2.1rem] leading-[3.15rem]">
              Dentique Solutions also offers a range of additional services,
              such as credentialing, accounts receivable management, and
              practice consulting. Our pricing for these services is flexible
              and can be added to any of our standard packages or customized
              solutions.
            </p>
          </div>
        </div>
      </div>
      <div className="h-10 w-full flex justify-center gap-2 items-center pb-[10rem] pt-[3rem]">
        {[
          "insurance-processing-pricing",
          "insurance-verification",
          "patient-billing",
        ].map((item, key) => (
          <span
            key={key}
            className={`h-[9px] ${
              index === item ? "w-10 bg-[#AF7D44]" : "w-5 bg-[#D9D9D9]"
            }  rounded-l-full rounded-r-full`}
          />
        ))}
      </div>
    </section>
  );
}

export default ServicesPricing;
