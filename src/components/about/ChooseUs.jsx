import parse from "html-react-parser";

export default function ChooseUs({ data }) {
  return (
    <section className="md:grid grid-cols-5">
      <div className="col-span-2 bg-[#AF7D44] text-white py-[10rem] px-[2rem] md:px-[4rem]">
        <h2 className="mb-[3.5rem] font-semibold leading-[5.9rem] text-[4.5rem] max-w-[45rem]">
          {data?.chooseHeading}
        </h2>
        <ul>
          {data?.chooseBullets?.map((item, index) => {
            return (
              <li key={index} className="mb-3">
                <div className="flex items-center gap-[1.5rem]">
                  <svg
                    width="18"
                    height="17"
                    className="sm:w-[18px] h-auto w-[12px]"
                    viewBox="0 0 18 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 2L8.52589 8.52589C8.69817 8.69817 8.69817 8.97749 8.52589 9.14977L2.22058 15.4551"
                      stroke="white"
                      strokeWidth="2.20575"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10.1611 2L16.687 8.52589C16.8593 8.69817 16.8593 8.97749 16.687 9.14977L10.3817 15.4551"
                      stroke="white"
                      strokeWidth="2.20575"
                      strokeLinecap="round"
                    />
                  </svg>
                  <h3 className="font-semibold mt-[1.1rem] text-[2.6rem] mb-[1rem]">
                    {item.heading}
                  </h3>
                </div>
                <p className="leading-[3rem] ml-[3rem] text-[2rem] mb-[2.3rem]">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="col-span-3 bg-[#f0f0f0] text-[#4f4f4f] center py-[10rem] px-[2rem] md:px-[4rem]">
        <div className="max-w-[85.4rem]">
          <div className="mb-10 sm:mb-[6rem] lg:mb-[10rem] xl:mb-[13rem]">
            <h3 className="font-semibold text-[4.5rem] text-[#2a2a2a] max-w-[35rem] leading-[5.5rem]">
              {data?.makeUsDifferent?.heading}
            </h3>
            <span className="block w-[7rem] h-1 sm:h-2 bg-[#AF7D44] my-3 sm:my-9" />
            <p className="text-[2rem] leading-[3rem]">
              {parse(data?.makeUsDifferent?.description)}
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-[4.5rem] text-[#2a2a2a] max-w-[35rem] leading-normal">
              {data?.approch?.heading}
            </h3>
            <span className="block w-[7rem] h-1 sm:h-2 bg-[#AF7D44] sm:my-9 my-3" />
            <p className="text-[2rem] leading-[3rem]">
              {data?.approch?.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
