import { Swiper, SwiperSlide } from "swiper/react";
import ReviewsCard from "./ReviewsCard";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import imageResolver from "../../../utils/image-resolver";

function FeedBack({ data }) {
  const config = {
    loop: true,
    speed: 500,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    slidesPerView: "auto",

    spaceBetween: 40,
    pagination: {
      clickable: true,
      el: ".custom-swiper-pagination",
    },

    navigation: {
      nextEl: ".custom-swiper-button-next",
      prevEl: ".custom-swiper-button-prev",
    },

    modules: [Navigation, Pagination, Autoplay],
  };
  return (
    <section className="bg-gray-50 py-[12rem] px-[2rem] lg:py-[20rem]">
      <div className="max-w-[152.737rem] mx-auto">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-[1rem] mb-[8.465rem]">
            <h2 className="text-[4.836rem] font-bold">Client</h2>
            <h2 className="relative text-[4.836rem] font-bold text-[#AF7D44]">
              FeedBack
              <svg
                className="absolute -bottom-2 left-[-2rem]"
                width="242"
                height="15"
                viewBox="0 0 242 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.51081 6.15141C42.1246 2.35796 144.968 -1.7038 239.429 12.3968"
                  stroke="#AF7D44"
                  strokeWidth="4.83602"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </h2>
          </div>
        </div>
        <div className="relative pb-[9.348rem]">
          <Swiper {...config} className="py-5">
            {[...data, ...data].map((rev, index) => (
              <SwiperSlide key={index} className="max-w-[72.5rem]">
                <ReviewsCard
                  name={rev.username}
                  occupation={rev.subheading}
                  review={rev.review}
                  profile={imageResolver(rev.profile).path}
                />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="flex gap-3 sm:absolute bottom-0 right-10 sm:justify-normal justify-end">
            <div className="custom-swiper-button-prev z-[999] bg-white rounded-full">
              <LeftArrow />
            </div>
            <div className="custom-swiper-button-next z-[999] bg-white rounded-full">
              <RightArrow />
            </div>
          </div>
          <div className="custom-swiper-pagination absolute left-0 right-0 bottom-[20px] flex justify-center"></div>
        </div>
      </div>
    </section>
  );
}

export default FeedBack;

const RightArrow = () => (
  <div className="p-3 bg-[#AF7D44] rounded-md flex justify-center items-center">
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.7744 5.86426L20.842 14.9318L11.7744 23.9993"
        stroke="white"
        strokeWidth="1.81351"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const LeftArrow = () => (
  <div className="p-3 bg-white shadow-md rounded-md flex justify-center items-center">
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18.4884 23.9993L9.4209 14.9318L18.4884 5.86426"
        stroke="#363A3D"
        strokeWidth="1.81351"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);
