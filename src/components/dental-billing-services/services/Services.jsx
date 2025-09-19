import imageResolver from "../../../utils/image-resolver";
import ServiceCard from "./ServiceCard";

function Services({ data, cards }) {
  return (
    <div className="bg-[url(/imgs/service-steps-bg.png)] bg-cover bg-center bg-no-repeat mt-[-8rem] flex flex-col gap-10 sm:gap-36 md:p-10 p-5">
      <div className="flex flex-col items-center gap-4 max-w-[104.5rem] px-[2rem] mx-auto mt-[20rem]">
        <h2 className="text-center text-[4.625rem] customeSm:text-[5.325rem] font-custom leading-[5.988rem]  customeSm:leading-[7.988rem]">
          {data?.heading}
        </h2>
        <p className="text-center text-[#646A69] mt-[1.8rem] mb-[3.4rem] font-customNormal text-[2.1rem] leading-[3.15rem]">
          {data?.description}
        </p>
      </div>
      <div className="max-w-[149.2rem] px-[2rem] mx-auto flex flex-col gap-20">
        {cards?.map((item, index) => (
          <ServiceCard
            img={imageResolver(item.banner).path}
            heading={item.heading}
            reverse={item.reverseAlignment}
            points={item.points}
            key={index}
            tagline={item.description}
            firstPointHeading={item.firstPointHeading}
            firstPoints={item.firstPoints}
            secondHeading={item.secondHeading}
            secondPoints={item.secondPoints}
            thirdHeading={item.thirdHeading}
            thirdPoints={item.thirdPoints}
          />
        ))}
      </div>
      <div className="max-w-[117.2rem] px-[2rem] mx-auto flex flex-col gap-14 items-center sm:mb-52 mb-20">
        <p className="am:text-lg text-[#828284] text-center font-customNormal text-[2.293rem] leading-[3.668rem]">
          {data?.footNote}
        </p>
        <button className="bg-[#AF7D44] text-[2.165rem] leading-[2.165rem] text-white py-[2.547rem] px-[3.841rem] rounded-l-full rounded-r-full">
          {data?.Btn?.label}
        </button>
      </div>
    </div>
  );
}

export default Services;
