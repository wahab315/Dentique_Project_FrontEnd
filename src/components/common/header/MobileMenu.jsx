import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

function MobileMenu({ isOpen, currentRoute, list, setIsOpen, submenu }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reset = () => {
    setIsOpen(false);
    setMenuOpen(false);
  };
  return (
    <div
      className={`bg-white absolute top-[105px] left-0 z-40 text-[24px] lg:hidden w-full ${
        isOpen ? "max-h-screen" : "max-h-0"
      }  overflow-hidden transition-all duration-700 shadow-lg`}
    >
      <nav className="p-5 pb-10">
        {list && (
          <ul>
            {list?.map((el, index) => {
              return (
                <li key={index} className="nav-item">
                  {el.label === "Services" ? (
                    <div>
                      <a
                        className="flex gap-2 items-center"
                        onClick={() => setMenuOpen((prev) => !prev)}
                      >
                        {el.label}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="size-5"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </a>
                      <div
                        className={`flex flex-col gap-3 overflow-hidden  ${
                          menuOpen ? "max-h-screen ml-3 mt-2" : "max-h-0"
                        } transition-all duration-700`}
                      >
                        {submenu?.map((item, key) => (
                          <Link
                            key={key}
                            onClick={reset}
                            className="text-gray-500"
                            href={item.link}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-1 items-center">
                      <Link href={`${el?.link}`} onClick={reset}>
                        <p
                          className={`${
                            currentRoute === el.link
                              ? "text-main"
                              : "text-black"
                          }`}
                        >
                          {el.label}
                        </p>
                      </Link>
                      {el.menu && (
                        <Image
                          src="/icons/arrow-down.svg"
                          width={25}
                          height={20}
                          alt="img"
                        />
                      )}
                    </div>
                  )}
                </li>
              );
            })}
            <li className="pt-4" onClick={reset}>
              <Link
                onClick={() => setIsOpen(false)}
                href="/contact"
                className="py-6 px-14 text-xl rounded-md bg-[#AF7D44] text-white"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </div>
  );
}
export default MobileMenu;
