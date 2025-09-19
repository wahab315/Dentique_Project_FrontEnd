import Image from "next/image";
import parse from "html-react-parser";
import imageResolver from "../../utils/image-resolver";

export default function PresidentBio({ data }) {
  console.log(data);
  return (
    <section className="relative grid md:grid-cols-2 items-center gap-5 sm:gap-10 lg:gap-20 xl:gap-[13rem] max-w-[138rem] px-4 mx-auto py-[8rem] lg:py-[15rem]">
      <div className="relative h-[60rem]">
        <Image
          src={imageResolver(data?.profile).path}
          alt="Saman Masoudi"
          fill
          className="object-cover"
        />
      </div>
      <div>
        <h2 className="text-[4rem] font-custom">{data?.name}</h2>
        <p className="text-[2.46rem] mb-5">{data?.designation}</p>
        <div id='presendentText' className="leading-normal text-[2.46rem]">{parse(data?.bio)}</div>
      </div>
    </section>
  );
}
