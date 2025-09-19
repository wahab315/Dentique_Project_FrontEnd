import Image from "next/image";

function ServiceStep6({ img, heading, points, index }) {
  return (
    <section className="lg:min-h-[530px] flex justify-end my-44">
      <div className="relative w-full text-white max-w-[1450px] lg:min-h-[530px] px-[2rem] bg-[#AF7D44] flex md:flex-row flex-col md:gap-0 gap-10 items-center lg:ml-52 lg:p-0 py-[8rem] md:p-10">
        <Image
          src="/icons/dots.png"
          alt="Dots"
          width={120}
          height={77}
          className="object-contain absolute top-14 right-14 lg:block hidden"
        />
        <div className="lg:absolute relative lg:top-[50%] lg:translate-y-[-50%] lg:-left-[190px]">
          <Image
            src={img}
            alt="Step 4"
            width={440}
            height={410}
            className="object-cover rounded-lg"
          />
          <span className="absolute top-0 left-0 w-16 h-16 flex items-center justify-center bg-[#AF7D44] rounded-tl-lg text-4xl text-white">
            {index}
          </span>
        </div>
        <div className="flex flex-col gap-2 sm:gap-14 max-w-[713px] mx-auto md:pl-10 lg:pl-52 xl:pl-0">
          <h4 className="font-semibold text-[3.5rem] customeSm:text-[4.8rem] leading-[4.5rem] customeSm:leading-[5.9rem] mb-[1.2rem]">
            {heading}
          </h4>
          <div className="">
            {points?.map((item, index) => (
              <div key={index} className="flex gap-[2rem] mt-[3rem]">
                <svg
                  width="49"
                  height="49"
                  viewBox="0 0 49 49"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="md:mt-[-.3rem] mt-[-.9rem] w-[6rem] md:w-[4rem]"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M24.4186 3.81592C13.0573 3.81592 3.81445 13.0588 3.81445 24.4201C3.81445 35.7814 13.0573 45.0242 24.4186 45.0242C35.7799 45.0242 45.0228 35.7814 45.0228 24.4201C45.0228 13.0588 35.7799 3.81592 24.4186 3.81592ZM24.4186 40.4455C15.5827 40.4455 8.39316 33.256 8.39316 24.4201C8.39316 15.5842 15.5827 8.39462 24.4186 8.39462C33.2545 8.39462 40.4441 15.5842 40.4441 24.4201C40.4441 33.256 33.2545 40.4455 24.4186 40.4455ZM22.3838 27.287L32.9759 16.6969L36.2115 19.9326L22.3838 33.7623L14.6611 26.0375L17.8967 22.8019L22.3838 27.287Z"
                    fill="#ffff"
                  />
                </svg>
                <div className="">
                  <h6 className="font-custom text-[2.5rem] customeSm:text-[3.107rem] leading-[4.5rem]">
                    {item.heading}
                  </h6>
                  <p className="text-[2.1rem] leading-[3.2rem] font-customeLight">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceStep6;
