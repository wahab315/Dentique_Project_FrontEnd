import ServiceStep1 from "./ServiceStep1";
import ServiceStep3 from "./ServiceStep3";
import ServiceStep2 from "./ServiceStep2";
import imageResolver from "../../../utils/image-resolver";

function Steps({ data, desc }) {
  return (
    <section>
      <div className="bg-[url(/imgs/service-steps-bg.png)] bg-cover bg-center">
        <ServiceStep1
          img={imageResolver(data[0]?.banner).path}
          heading={data[0]?.heading}
          points={data[0]?.servicePoints}
          index={1}
        />
      </div>
      <ServiceStep2
        heading={data[1]?.heading}
        points={data[1]?.servicePoints}
        index={2}
      />
      <div className="max-w-[156.737rem] px-[2rem] mx-auto py-[12rem] md:py-[16.4rem]">
        <ServiceStep3
          img={imageResolver(data[2]?.banner).path}
          heading={data[2]?.heading}
          points={data[2]?.servicePoints}
        />
      </div>
      <div className="bg-[url(/imgs/service-3-steps/footer-bg.png)] bg-cover bg-center flex justify-center items-center py-[15rem]">
        <p className="text-[2.93rem] leading-[4.26rem] font-customNormal text-white px-[2rem] text-center max-w-[125rem]">
          {desc}
        </p>
      </div>
    </section>
  );
}

export default Steps;
