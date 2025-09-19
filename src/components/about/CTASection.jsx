import imageResolver from "../../utils/image-resolver";
import Image from "next/image";
import Link from "next/link";

export default function CTASection({ data, data1 }) {
  return (
    <section>
      <div className="relative z-50 py-[5rem] px-[2rem] bg-[#2A2A2A]">
        <div className="flex items-center justify-between flex-col customeSm:flex-row gap-5 sm:gap-10 max-w-[152.737rem] mx-auto">
          <h2 className="text-[3rem] font-semibold text-white text-center customeSm:text-start">
            {data1?.CTAHeading}
          </h2>
          <Link
            href={data1?.btn?.link}
            className="border border-white text-center text-white text-[1.8rem] font-customNormal py-[1.5rem] px-[6rem] rounded-[1rem]"
          >
            {data1?.btn?.label}
          </Link>
        </div>
      </div>
      <div className="relative z-10 py-10 sm:px-10 px-5 min-h-[95rem] text-white flex justify-center items-center -mt-1">
        <Image
          src={imageResolver(data?.banner).path}
          alt="CTA Banner"
          fill
          className="object-cover -z-10"
        />
        <div className="max-w-[120.3rem] px-[2rem] flex flex-col items-center">
          <div className="w-[6.9rem] h-[1rem] bg-white" />
          <div className="text-center mt-[5rem]">
            <h3 className="text-[4.5rem] customeSm:text-[6.533rem] pb-[3.87rem] leading-[5.8rem] customeSm:leading-[8rem] lg-leading-[10.2rem] mx-auto max-w-[90.9rem] font-semibold">
              {data?.heading}
            </h3>
            <p className="font-customeLight text-[2.5rem] lg:text-[2.933rem] leading-[4.2rem] text-center">
              {data?.description}
            </p>
          </div>

          <a
            href={data?.Btn?.link}
            className="bg-[#AF7D44] mt-[9.2rem] text-[2.2rem] py-[2.01rem] px-[5.43rem] rounded-[.5rem] text-white"
          >
            {data?.Btn?.label}
          </a>
        </div>
      </div>
    </section>
  );
}
