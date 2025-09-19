function ScheduleDemo({ data }) {
  return (
    <section className="my-[10.365rem] lg:my-[17.365rem] pl-10 sm:pl-40">
      <div className="bg-[url(/imgs/schedule-bg.webp)] bg-cover bg-left min-h-[72.1rem] flex items-center justify-center gap-5 md:gap-12 lg:gap-10 xl:gap-32 text-white px-5 sm:px-10 lg:flex-row flex-col">
        <h2 className="max-w-[75rem] lg:max-w-[52.8rem] text-[3.9rem] leading-[5.3rem]  customeSm:text-[4.3rem]  lg:text-[5rem] font-semibold">
          {data?.title}
        </h2>
        <div className="max-w-[75rem]">
          <p className="text-[2.1rem] font-customNormal leading-[3.165rem] mb-[4.1rem]">
            {data?.description}
          </p>
          <a
            href={data?.btn[0]?.link}
            className="px-[3.15rem] py-[1.358rem] rounded-[.8rem] text-[2.257rem] bg-white w-fit text-black"
          >
            {data?.btn[0]?.label}
          </a>
        </div>
      </div>
    </section>
  );
}

export default ScheduleDemo;
