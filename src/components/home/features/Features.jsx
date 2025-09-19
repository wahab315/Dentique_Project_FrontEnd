import imageResolver from "../../../utils/image-resolver";
import Image from "next/image";
import Link from "next/link";

function Features({ data }) {
  return (
    <section className="bg-[url(/imgs/features-bg.webp)] bg-cover bg-center bg-no-repeat flex items-center">
      <div className="max-w-[156.737rem] px-[2rem] mx-auto w-full flex flex-col gap-5 sm:gap-16">
        {/* Key Features */}
        <div className="customeXs:mt-[15.2rem] mt-[10rem]">
          <div className="mb-[8.5rem]">
            <h1 className="text-center mb-[3.2rem] font-customNormal leading-[5rem] text-[4rem] customeXs:text-[6.5rem]">
              {data?.title}
            </h1>
            <p className="text-[#646A69] text-[2.1rem] font-customNormal leading-[3.15rem] text-center max-w-[87.5rem] mx-auto">
              {data?.description}
            </p>
          </div>
          <div className="flex items-center gap-[3.919rem] justify-between lg:flex-row flex-col">
            {data?.keyFeaturesServices?.map((item, index) => (
              <Link
                href={item.link}
                key={index}
                className={` ${
                  item.banner.data ? "" : "bg-white"
                } rounded-[2.6rem] w-full pt-[1.6rem] px-[2.3rem] pb-[2.619rem] `}
                style={{
                  backgroundImage: item.banner.data
                    ? `url(${imageResolver(item.banner).path})`
                    : undefined,
                  backgroundSize: item.banner.data ? "cover" : undefined,
                  backgroundPosition: item.banner.data ? "center" : undefined,
                }}
              >
                <Image
                  src={imageResolver(item.icon).path}
                  alt={item.title}
                  width={106}
                  height={113}
                  className="object-contain"
                />
                <h6
                  className={`text-[2.8rem] font-customNormal ${item.banner.data && "text-white"}`}
                >
                  {item.title}
                </h6>
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-center">
            <a
              href={data?.btn?.link}
              className="bg-[#AF7D44] text-white rounded-[1rem] text-[2.1rem] my-[7rem] customeXs:my-[12.9rem] py-[2.111rem] px-[6.5rem]"
            >
              {data?.btn?.label}
            </a>
          </div>
        </div>
        {/* About us  */}
        <div className="flex mb-[10.6rem] customeXs:mb-[19.6rem] relative rounded-[1rem] lg:flex-row flex-col-reverse">
          {/* righ section */}
          <div className="lg:w-1/2 px-[3rem] customeXs:px-[5rem] md:px-[7rem] lg:px-[10rem] bg-black flex flex-col gap-10 justify-center items-center lg:rounded-tl-lg rounded-bl-lg lg:rounded-br-none rounded-br-lg">
            <div className="flex flex-col gap-10 items-start py-[5rem] md:py-[7rem] lg:py-[0rem]">
              <span className="rounded-l-full rounded-r-full bg-[#AF7D44] text-white py-[.7rem] px-[5.3rem] text-[1.7rem] font-custom">
                {data?.aboutBadge}
              </span>
              <h3 className="font mb-[2.5rem] customeXs:mb-[0rem] text-[2.5rem] customeXs:text-[3rem] md:text-[4rem] lg:text-[5rem] text-white">
                {data?.aboutTitle}
              </h3>
            </div>
          </div>
          {/* left section */}
          <div className="h-full min-h-[35rem] md:min-h-[50rem] lg:min-h-[72rem] lg:w-1/2 relative z-10">
            <Image
              src={imageResolver(data?.aboutImg).path}
              alt="Feature Bg"
              className="rounded-tr-lg rounded-br-lg -z-10 object-cover"
              fill
            />
          </div>
          <Link href={data?.aboutBtn?.link}>
            <Image
              src="/imgs/feature-btn.webp"
              alt="Feature Bg"
              width={152}
              height={152}
              className="absolute bottom-0 right-0 cursor-pointer rounded-br-lg z-20 lg:w-[15.2rem] md:w-[10rem] w-[5rem] h-auto"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Features;
