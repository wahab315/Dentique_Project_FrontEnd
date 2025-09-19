import imageResolver from "../../../utils/image-resolver";
import Image from "next/image";

function Services({ data }) {
  return (
    <section className="bg-cover bg-center bg-[url(/imgs/services-bg.png)] pt-[10rem] customeSm:pt-[15.5rem] pb-[10rem]">
      <div className="max-w-[156.737rem] px-[2rem] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 sm:gap-y-24 gap-x-10 justify-between">
        {/* Text Portions */}
        <div className="lg:row-span-4 lg:col-span-1 sm:col-span-2 flex flex-col gap-10">
          <div className="flex flex-col max-auto lg:max-w-[37.2rem] lg:justify-start lg:items-start w-full justify-center items-center text-[#222222]">
            <h2 className="lg:text-start text-center text-[5rem] lg:text-[6.5rem] font-customNormal leading-[8.2rem]">
              Why Choose Us?
            </h2>
            <p className="text-center my-[3rem] lg:text-start text-[2.5rem] font-customeLight leading-[3.239rem]">
              {data?.description}
            </p>
          </div>
        </div>
        {/* Services */}
        {data?.serviceCard?.map((item, index) => (
          <div key={index} className="w-full">
            <div
              className="flex gap-[2rem] w-full justify-startitems-center"
              key={index}
            >
              <Image
                src={imageResolver(item.icon).path}
                alt={item.title}
                width={48}
                height={52}
                className="object-contain"
              />
              <p className="text-[2.5rem] font-semibold">{item.title}</p>
            </div>
            <div className="ml-[8.2rem] mb-[3rem] flex items-start text-[1.9rem] leading-[2.58rem] text-[#3E3E3E]">
              <div>
                <span className="w-[.5rem] h-[.5rem] bg-[#3E3E3E] rounded-full block mr-4 mt-3"></span>
              </div>
              {item.point1}
            </div>
            <div className="flex ml-[8.2rem] items-start text-[1.9rem] text-[#3E3E3E]">
              <div>
                <span className="w-[5px] h-[5px] bg-[#3E3E3E] rounded-full block mr-4 mt-3"></span>
              </div>
              {item.point2}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
