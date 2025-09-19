import imageResolver from "./../../../utils/image-resolver";
import Image from "next/image";

function AppoitmentSteps({ data }) {
  return (
    <section className="flex justify-center items-center py-[10rem] px-[2rem]">
      <div className="flex flex-col gap-16">
        <div className="text-center">
          <h2 className="text-[4rem] customeSm:text-[4.476rem] lg:text-[6.476rem] font-semibold">
            {data?.title}
          </h2>
          <p className="text-[2.428rem] mt-[2.449rem] mb-[6.9rem] text-[#141414BF]">
            {data?.description}
          </p>
        </div>
        <div className="flex justify-center gap-[2rem] flex-wrap items-start">
          {data?.steps?.map((item, index) => (
            <div key={index} className="flex items-center pb-10 lg:pb-0">
              {/* Card */}
              <div className="max-w-[35.5rem] flex flex-col sm:gap-12 gap-4 items-center">
                <div className="relative">
                  <Image
                    src={imageResolver(item?.icon).path}
                    alt={item.title}
                    width={248}
                    height={248}
                    className="object-contain max-w-[15rem] sm:max-w-[24.8rem]"
                  />
                  {index !== 0 && (
                    <Image
                      src="/icons/a-arrow.svg"
                      alt="arrow"
                      width={94}
                      height={21}
                      className="object-contain absolute -left-[11.5rem] w-[9.rem4] h-auto top-[50%] translate-y-[-50%] lg:block hidden"
                    />
                  )}
                </div>
                <h3 className="text-[3.138rem] font-bold text-center">
                  {item.title}
                </h3>
                <p className="text-[#646A69] text-[1.9rem] text-center">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AppoitmentSteps;
