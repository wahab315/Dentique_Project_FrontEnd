import Image from "next/image";

function ServiceStep({ img, heading, points, reverse }) {
  return (
    <div
      className={`flex ${
        reverse ? "md:flex-row-reverse" : "md:flex-row"
      } items-center justify-between flex-col gap-[4rem] md:gap-9 lg:gap-16 xl:gap-20`}
    >
      <Image
        src={img}
        alt={heading}
        width={550}
        height={621}
        className="object-cover rounded-lg"
      />

      <div>
        <h4 className="font-semibold text-[3.5rem] customeSm:text-[4.8rem] leading-[4.5rem] customeSm:leading-[5.9rem] mb-[3rem] text-[#444343]">
          {heading}
        </h4>
        <div className="">
          {points?.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-[1.6rem] mt-[2rem]"
            >
              <svg
                width="49"
                height="49"
                viewBox="0 0 49 49"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="min-w-[4rem] min-h-[4rem] h-auto"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M24.4186 3.81592C13.0573 3.81592 3.81445 13.0588 3.81445 24.4201C3.81445 35.7814 13.0573 45.0242 24.4186 45.0242C35.7799 45.0242 45.0228 35.7814 45.0228 24.4201C45.0228 13.0588 35.7799 3.81592 24.4186 3.81592ZM24.4186 40.4455C15.5827 40.4455 8.39316 33.256 8.39316 24.4201C8.39316 15.5842 15.5827 8.39462 24.4186 8.39462C33.2545 8.39462 40.4441 15.5842 40.4441 24.4201C40.4441 33.256 33.2545 40.4455 24.4186 40.4455ZM22.3838 27.287L32.9759 16.6969L36.2115 19.9326L22.3838 33.7623L14.6611 26.0375L17.8967 22.8019L22.3838 27.287Z"
                  fill="#AF7D44"
                />
              </svg>
              <div>
                <h6 className="text-[#444343] font-custom text-[3rem] customeSm:text-[3.107rem] leading-[4.5rem]">
                  {item.heading}
                </h6>
                <p className="text-[2.3rem] leading-[3.45rem] font-customeLight text-[#3F3F3F]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServiceStep;
