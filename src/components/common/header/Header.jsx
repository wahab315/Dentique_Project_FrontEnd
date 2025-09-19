"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
// import logo from "../../../../../public/logo.png";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import imageResolver from "../../../utils/image-resolver";

const submenu = [
  {
    link: "/insurance-claims-processing",
    label: "Insurance Claims Processing",
  },
  {
    link: "/patient-billing",
    label: "Patient Billing",
  },
  {
    link: "/insurance-verification",
    label: "Insurance Verification",
  },
];

function Header({ data, top }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const currentRoute = router.pathname?.slice(0);

  return (
    <header className="bg-black">
      <div className="bg-[#EEEEEE] lg:block hidden">
        <div className="max-w-[156.737rem] px-[4rem] pt-[1.8rem] pb-[1.8rem] mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <Link
              href="mailto:info@dentiquebillingsolutions.com"
              className="pr-[3.4rem] border-r border-dashed border-gray-300 text-[2.3rem] leading-[3.5rem] font-normal"
            >
              {top?.email}
            </Link>

            <a
              href="tel:+16506698336"
              className="pl-[3.4rem] text-[2.363rem] leading-[3.5rem] font-normal"
            >
              {top?.phone}
            </a>
          </div>
          <div className="flex items-center gap-[4.5rem]">
            {top?.socials?.map((item, key) => (
              <Link
                href={item.link}
                key={key}
                className="flex items-center justify-center"
              >
                <Image
                  src={imageResolver(item.img).path}
                  alt={item.link}
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-[156.737rem] px-[4rem] pt-[1.8rem] pb-[1.8rem] mx-auto flex items-center justify-between">
        <Link href={"/"}>
          <Image
            src={imageResolver(data?.logo).path || "/logo.png"}
            alt={"header-logo"}
            width={113}
            height={113}
            className="lg:w-[11.3rem] h-auto md:w-[10rem] w-[8rem]"
          />
        </Link>

        <nav>
          <ul className="center gap-[3.65rem] hidden lg:flex relative text-white">
            {data?.header?.slice(0, 6).map((el, index) => {
              return (
                <li
                  key={index}
                  className={`${
                    currentRoute === el.link
                      ? "underline underline-offset-4"
                      : null
                  } nav-item`}
                >
                  {el.label === "Services" ? (
                    <div className="group">
                      <div className="flex gap-1 items-center">
                        <p className="text-[2.133rem]">{el.label}</p>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="text-white"
                          height={20}
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div className="flex-col absolute z-50 top-14 left-[50%] translate-x-[-13%] hidden group-hover:flex">
                        <div className="h-14 w-28 -top-14 left-[50%] translate-x-[-50%] absolute z-50 shadow-lg" />
                        {submenu?.map((item, key) => (
                          <Link
                            className="bg-white text-black py-5 px-2 border-b-4 border-[#AF7D44] hover:bg-[#ffefdd] transition-colors duration-300"
                            key={key}
                            href={item.link}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link href={el?.link} className="text-[2.133rem]">
                      {el.label}
                    </Link>
                  )}
                </li>
              );
            })}
            <li className="">
              <Link
                href="/contact"
                className="pt-[2.2rem] pb-[2.2rem] pl-[5.333rem] pr-[5.333rem] text-[2rem] rounded-[1rem] bg-[#AF7D44] text-white leadin-[2.133rem]"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
        <button
          className="lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="open menu"
        >
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
              viewBox="0 0 24 24"
              className="text-white"
            >
              <g id="close">
                <path
                  id="x"
                  d="M18.717 6.697l-1.414-1.414-5.303 5.303-5.303-5.303-1.414 1.414 5.303 5.303-5.303 5.303 1.414 1.414 5.303-5.303 5.303 5.303 1.414-1.414-5.303-5.303z"
                  fill="currentColor"
                />
              </g>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="36"
              height="36"
              viewBox="0 0 50 50"
              className="text-white"
            >
              <path
                d="M 5 8 A 2.0002 2.0002 0 1 0 5 12 L 45 12 A 2.0002 2.0002 0 1 0 45 8 L 5 8 z M 5 23 A 2.0002 2.0002 0 1 0 5 27 L 45 27 A 2.0002 2.0002 0 1 0 45 23 L 5 23 z M 5 38 A 2.0002 2.0002 0 1 0 5 42 L 45 42 A 2.0002 2.0002 0 1 0 45 38 L 5 38 z"
                fill="currentColor"
              ></path>
            </svg>
          )}
        </button>
      </div>
      <MobileMenu
        setIsOpen={setIsOpen}
        currentRoute={currentRoute}
        list={data?.header}
        isOpen={isOpen}
        submenu={submenu}
      />
    </header>
  );
}

export default Header;
