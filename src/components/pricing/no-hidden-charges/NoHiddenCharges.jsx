function NoHiddenCharges({ data }) {
  return (
    <section className="max-w-[156.737rem] px-[4rem] mx-auto pt-[8rem] lg:pt-[14rem]">
      <div className="max-w-[115rem]">
        <h1 className="font-customNormal text-[4.2rem] customeSm:text-[5.491rem] leading-[7rem]">
          {data?.heading}
        </h1>
        <p className="text-[#646A69] mt-[.6rem] customeSm:mt-[2.1rem] mb-[4rem] customeSm:mb-[7.8rem] font-customNormal text-[2.1rem] leading-[3.15rem]">
          {data?.description}
        </p>
      </div>

      <div className="flex lg:flex-row flex-col gap-[3.6rem]">
        <div className="bg-[#F6F6F6] p-[3.2rem] customeSm:p-[6.101rem] lg:w-1/2">
          <h1 className="pb-[3.6rem] border-b font-customNormal text-[2.75rem] customeSm:text-[3.05rem] leading-[4.576rem] border-black">
            {data?.card1heading}
          </h1>
          <div className="">
            {data?.pointsCard1?.map((item, key) => (
              <div
                key={key}
                className="flex items-start gap-[1.4rem] customeSm:gap-[3rem] mt-[3.6rem]"
              >
                <h4 className="font-custom text-[3.3rem] customeSm:text-[4.271rem] text-[#AF7D44]">
                  {"0" + (key + 1)}
                </h4>
                <div className="mt-[.5rem]">
                  <h6 className="font-custom text-[2.56rem]">{item.heading}</h6>
                  <p className="font-customNormal text-[2.1rem] leading-[3.15rem] text-[#646A69]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-[#F6F6F6] p-[3.2rem] customeSm:p-[6.101rem] flex flex-col gap-9 justify-center lg:w-1/2">
          <h6 className="italic font-semibold text-[2.684rem] leading-[3.538rem]">
            {data?.card2heading}
          </h6>
          <div className="text-[#646A69]">
            <p className="font-customNormal text-[2.1rem] leading-[3.15rem] text-[#646A69]">
              {data?.card2DescriptionPara1}
            </p>
            <p className="mt-[2rem] font-customNormal text-[2.1rem] leading-[3.15rem] text-[#646A69]">
              {data?.card2DescriptionPara2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NoHiddenCharges;
