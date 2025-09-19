import imageResolver from "../../../utils/image-resolver";
import Image from "next/image";

function ServiceHome({ data }) {
  return (
    <section className="py-[12.8rem] bg-[#F0F0F0]">
      <div className="max-w-[156.737rem] px-[2rem] mx-auto flex flex-col sm:gap-24 gap-10">
        <span className="w-full pb-5 border-b sm:text-lg text-[#1D1F1E]"></span>
        <h1 className="text-[3.5rem] customeXs:text-[4.5rem] leading-[4.8rem] lg:text-[6.5rem] font-customNormal">
          {data?.title}
        </h1>
        <div className="grid md:grid-cols-2 gap-[5rem]">
          {data?.services?.map((item, index) => (
            <div key={index}>
              <Image
                src={imageResolver(item.icon).path}
                alt={item.title}
                width={62}
                height={62}
                className="object-contain"
              />
              <h4 className="text-[3rem] lg:text-[3.9rem] pt-[3.04rem] pb-[1.56rem] font-customNormal">
                {item.title}
              </h4>
              <p className="text-[2.1rem] font-customNormal text-[#646A69]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceHome;
