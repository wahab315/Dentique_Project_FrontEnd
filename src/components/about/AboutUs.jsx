export default function AboutUs({ data }) {
  return (
    <section className="bg-[#fff] border-[#22222282] border-y">
      <div className="max-w-[1430px] mx-auto grid sm:grid-cols-2">
        <div className="py-10 sm:py-[10rem] lg:py-[15rem] px-10 xl:pr-11 border-b sm:border-b-0 sm:border-r border-[#2222227b]">
          <h2 className="text-[4.5rem] mb-[2.1rem] sm:mb-4">
            {data?.missionHeading}
          </h2>
          <p className="text-[2.4rem] leading-normal">
            {data?.missionDescriprtion}
          </p>
        </div>
        <div className="py-10 sm:py-[100px] lg:py-[150px] px-10 xl:pl-[70px]">
          <h2 className="text-[4.5rem] mb-[2.1rem] sm:mb-4">
            {data?.visionHeading}
          </h2>
          <p className="text-[2.4rem] leading-normal">
            {data?.visionDescription}
          </p>
        </div>
      </div>
    </section>
  );
}
