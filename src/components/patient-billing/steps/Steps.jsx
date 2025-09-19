import imageResolver from "../../../utils/image-resolver";
import ServiceStep from "./ServiceStep";
import ServiceStep3 from "./ServiceStep3";

function Steps({ data, data1 }) {
  return (
    <section>
      <div className="bg-[url(/imgs/service-steps-bg.png)] py-[16rem]">
        <div className="max-w-[156.737rem] px-[2rem] mx-auto">
          <ServiceStep
            img={imageResolver(data[0]?.banner).path}
            heading={data[0]?.heading}
            points={data[0]?.servicePoints}
            index={1}
            reverse={true}
          />
          <div className="pt-[15rem]">
            <ServiceStep
              img={imageResolver(data[1]?.banner).path}
              heading={data[1]?.heading}
              points={data[1]?.servicePoints}
              index={2}
            />
          </div>
        </div>
      </div>
      <ServiceStep3
        heading={data[2]?.heading}
        points={data[2]?.servicePoints}
        index={5}
      />
      <div className="bg-linear-bg text-white flex items-center justify-center text-center py-[13.1rem]">
        <p className="max-w-[131.1rem] px-[2rem] font-customNormal text-[3rem] leading-[3.81rem]">
          {data1}
        </p>
      </div>
    </section>
  );
}

export default Steps;
