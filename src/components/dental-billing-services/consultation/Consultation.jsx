function Consultation({ data }) {
  // console.log('IMAGE', imageResolver(data?.banner).path)
  // const banner = imageResolver(data?.banner).path;
  return (
    <section className="bg-[url(/imgs/dental-billing/consultation-bg.png)] bg-cover bg-center my-[14rem] bg-no-repeat rounded-2xl max-w-[152.737rem] w-full mx-auto flex flex-col items-center justify-center text-white py-[8rem] px-[2rem]">
      <h1 className="text-[4.2rem] leading-[5.1rem] lg:text-[5.797rem] lg:leading-[8.115rem] font-semibold text-center">
        {data?.heading}
      </h1>
      <p className="font-customNormal text-[#ffffff8a] mt-[2.3rem] mb-[2.8rem] text-[2.129rem] leading-[3.194rem] text-center max-w-[108rem]">
        {data?.description}
      </p>
      <a
        href={data?.btn[0]?.link}
        className="bg-white rounded-l-full rounded-r-full text-[#AF7D44] text-[2.2rem] font-custom py-[1.2rem] px-[3.5rem]"
      >
        {data?.btn[0]?.label}
      </a>
    </section>
  );
}

export default Consultation;
