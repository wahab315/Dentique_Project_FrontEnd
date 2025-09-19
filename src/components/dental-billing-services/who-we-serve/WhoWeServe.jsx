import imageResolver from "../../../utils/image-resolver";
import Image from "next/image";
import Link from "next/link";

function WhoWeServe({ data }) {
  return (
    <section className="max-w-[156.737rem] px-[2rem] mx-auto flex justify-between items-center gap-[6rem] customeSm:gap-[8.498rem] lg:flex-row flex-col">
      <div className="lg:w-1/2 relative">
        <Image
          src={imageResolver(data?.banner).path}
          alt="Digital Empowerment"
          width={725}
          height={745}
          className="object-cover w-full"
        />
        <Link
          href={data?.imgBtn?.link}
          className="py-[.725rem] px-[3.328rem] text-[2.2rem] font-customNormal absolute bottom-2 ml-[1.5rem] mb-[1rem] sm:bottom-7 sm:left-7 w-fit rounded-l-full rounded-r-full bg-[#AF7D44] text-white mt-6"
        >
          {data?.imgBtn?.label}
        </Link>
      </div>
      <div className="lg:max-w-[62rem]">
        <h3 className="font-custom text-[4.2rem] customeSm:text-[5rem] leading-[6.502rem] text-[#3E3E3E]">
          {data?.heading}
        </h3>
        <p className="text-[#3e3e3ea2] mt-[0rem] customeSm:mt-[2.516rem] mb-[4.071rem] font-customNormal text-[2.129rem] leading-[3.194rem]">
          {data?.description}
        </p>
        <div className="grid grid-cols-2 sm:gap-x-24 gap-y-2 sm:gap-y-5">
          {data?.point?.map((item, key) => (
            <div className="flex items-center gap-4" key={key}>
              <svg
                width="25"
                height="26"
                viewBox="0 0 25 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="sm:min-w-[24px] min-w-[14px] w-[14px] sm:w-[24px]"
              >
                <path
                  d="M12.3694 0.869141C5.66712 0.869141 0.214844 6.32141 0.214844 13.0237C0.214844 19.726 5.66712 25.1783 12.3694 25.1783C19.0717 25.1783 24.524 19.726 24.524 13.0237C24.524 6.32141 19.0717 0.869141 12.3694 0.869141Z"
                  fill="#AF7D44"
                />
                <path
                  d="M18.5298 10.448L11.946 17.0316C11.7485 17.2291 11.4892 17.3285 11.2299 17.3285C10.9706 17.3285 10.7114 17.2291 10.5139 17.0316L7.22205 13.7398C6.8259 13.3438 6.8259 12.7036 7.22205 12.3076C7.61802 11.9115 8.25805 11.9115 8.6542 12.3076L11.2299 14.8834L17.0976 9.01584C17.4936 8.61969 18.1336 8.61969 18.5298 9.01584C18.9258 9.4118 18.9258 10.0518 18.5298 10.448Z"
                  fill="white"
                />
              </svg>
              <p className="text-[1.62rem] whitespace-nowrap">{item.point}</p>
            </div>
          ))}
        </div>
        <Link
          href={data?.Btn?.link}
          className="w-fit text-[1.855rem] py-[.9rem] px-[3.723rem] font-custom rounded-l-full rounded-r-full bg-[#AF7D44] text-white flex gap-2 items-center mt-[6.3rem]"
        >
          {data?.Btn?.label}
          <svg
            width="47"
            height="10"
            viewBox="0 0 47 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M46.1824 5.32747C46.4059 5.10401 46.4059 4.7417 46.1824 4.51823L42.5408 0.876629C42.3173 0.653163 41.955 0.653163 41.7316 0.876629C41.5081 1.1001 41.5081 1.46241 41.7316 1.68587L44.9685 4.92285L41.7316 8.15983C41.5081 8.3833 41.5081 8.74561 41.7316 8.96907C41.955 9.19254 42.3173 9.19254 42.5408 8.96907L46.1824 5.32747ZM0 5.49507H45.7778V4.35063H0V5.49507Z"
              fill="#fff"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}

export default WhoWeServe;
