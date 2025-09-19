import imageResolver from "../../../utils/image-resolver";
import ServiceStep from "./ServiceStep";
import ServiceStep2 from "./ServiceStep2";
import ServiceStep4 from "./ServiceStep4";
import ServiceStep5 from "./ServiceStep5";
import ServiceStep6 from "./ServiceStep6";

function Steps({ data }) {
  return (
    <section>
      <div className="bg-[url(/imgs/service-steps-bg.png)] py-[12rem] md:py-[20.4rem]">
        <div className="max-w-[156.737rem] px-[2rem] mx-auto">
          {/* <ServiceStep
            img={steps[0]?.img}
            heading={steps[0]?.heading}
            points={steps[0]?.points}
            index={1}
          /> */}
          <ServiceStep
            img={imageResolver(data[0]?.banner).path}
            heading={data[0]?.heading}
            points={data[0]?.servicePoints}
            index={1}
          />
          <div className=" mt-[9rem]     md:mt-[15rem]">
            <ServiceStep2
              heading={data[1]?.heading}
              points={data[1]?.servicePoints}
              index={2}
              reverse={true}
            />
          </div>
        </div>
      </div>
      <ServiceStep4
        img={imageResolver(data[2]?.banner).path}
        heading={data[2]?.heading}
        points={data[2]?.servicePoints}
        index={3}
        reverse={true}
      />
      <ServiceStep5
        heading={data[3]?.heading}
        points={data[3]?.servicePoints}
        index={4}
      />
      <ServiceStep6
        img={imageResolver(data[4]?.banner).path}
        heading={data[4]?.heading}
        points={data[4]?.servicePoints}
        index={5}
      />
    </section>
  );
}

export default Steps;
