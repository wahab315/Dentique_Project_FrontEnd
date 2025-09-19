function WhoWeAre({ data }) {
  return (
    <section className="max-w-[156.737rem] py-[10rem] customeXs:py-[25rem] px-[2rem] mx-auto bg-[url(/imgs/who-we-are.png)] bg-cover bg-no-repeat md:bg-center flex items-center justify-center flex-col gap-9">
      <h6 className="text-[2.6rem] font-semibold text-center uppercase">
        {data?.title}
      </h6>
      <p className="max-w-[140.737rem] leading-[4rem] text-center text-[2.7rem] customeSm:text-[4rem] lg:text-[5rem] text-[#3B3B3B]">
        {data?.description}
      </p>
      <a
        href={data?.Btn?.link}
        className="text-[2.124rem] font-custom py-[2.98rem] px-[5rem] mt-[3rem] rounded-lg uppercase bg-[#AF7D44] flex items-center gap-[1.5rem] text-white"
      >
        {data?.Btn?.label}
        <svg
          width="22"
          height="21"
          viewBox="0 0 22 21"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[2rem]"
        >
          <path
            d="M16.6378 9.22766L9.51797 2.10781L11.3948 0.230957L21.7189 10.555L11.3948 20.879L9.51797 19.0022L16.6378 11.8823H0.481445V9.22766H16.6378Z"
            fill="white"
          />
        </svg>
      </a>
    </section>
  );
}

export default WhoWeAre;
