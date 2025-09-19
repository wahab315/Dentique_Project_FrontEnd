import imageResolver from "../../../utils/image-resolver";
import Image from "next/image";

function Benefits({ data }) {
  return (
    <section className="py-[8rem] customeSm:py-[15rem] lg:py-[20rem] max-w-[156.737rem] px-[2rem] mx-auto">
      <div className="flex items-center justify-center flex-col">
        <h2 className="mb-[3.8rem] max-w-[85.8rem] text-center font-custom text-[3.7rem] customeSm:text-[5.325rem] leading-[5.188rem] customeSm:leading-[7.988rem]">
          {data?.heading}
        </h2>
        <p className="mb-[5rem] customeSm:mb-[9.6rem] font-customNormal text-[2.1rem] leading-[3.15rem] text-[#646A69] max-w-[93rem] text-center">
          {data?.description}
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-[.2rem] mx-auto w-full">
        {data?.BenefitCards?.map((item, key) => (
          <div
            key={key}
            className={`${
              item.color === "#000" ? "bg-black" : `bg-[${item.color}]`
            } z-10 min-h-[130px] sm:min-h-[200px] relative flex gap-2 justify-center items-center sm:flex-row flex-col`}
          >
            <Image
              src={imageResolver(item.banner).path}
              alt={item.name}
              fill
              className={`-z-10 object-cover`}
            />
            <Image
              src={imageResolver(item.icon).path}
              alt={item.name + "icon"}
              width={22}
              height={22}
              className="object-cover sm:w-[22px] w-[15px]"
            />
            <p
              className={`${
                item.dark ? "text-white" : "text-black"
              } text-[1.822rem] text-center sm:text-left`}
            >
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Benefits;
