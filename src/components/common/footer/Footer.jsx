// import logo from "../../../../public/logo.png";
import Link from "next/link";
import Image from "next/image";
import imageResolver from "../../../utils/image-resolver";
function Footer({ data }) {
  return (
    <footer className="relative z-[1] text-white">
      <Image
        alt=""
        src="/imgs/footer-bg.webp"
        fill
        className="-z-[1] object-cover"
      />
      {/* upper section */}
      <div className="bg-[#0B0B0BCC] lg:px-0 md:px-10 px-5 min-h-[688px] pt-32 pb-16 px-4">
        <div className="flex max-w-[1600px] lg:px-5 min-h-[500px] mx-auto flex-col gap-10 justify-between items-center">
          <div className="flex lg:flex-row flex-col lg:gap-0 gap-10 items-start justify-between w-full">
            <div className="flex lg:flex-row flex-col w-full justify-between gap-10">
              <div className="flex flex-col gap-10 w-fit">
                <Link href={"/"}>
                  <Image
                    alt={"footer-logo"}
                    src={imageResolver(data?.logo).path || "/logo.png"}
                    width={113}
                    height={113}
                    className="lg:w-[113px] h-auto md:w-[100px] w-[80px]"
                  />
                </Link>

                <p className="max-w-[48rem] text-[2.1rem] font-customNormal leading-[3.15rem]">
                  {data?.description}
                </p>
              </div>
              {/* services */}
              <div className="flex flex-col items gap-5 sm:gap-10 max-w-[300px]">
                <h3 className="font-semibold text-[2.65rem] leading-[3.988rem]">
                  Services
                </h3>
                <ul className="flex flex-col gap-2 sm:gap-5 text-[#FFFFFFCC]">
                  {data?.Services?.map((item, index) => (
                    <li key={index} className="sm:text-2xl">
                      <Link
                        href={item.link}
                        className="font-customNormal text-[2.511rem] leading-[3.2rem]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Office Details */}
              <div>
                <div className="flex flex-col items gap-5 sm:gap-10 w-[420px]">
                  <h3 className="font-semibold text-[2.65rem] leading-[3.988rem]">
                    Office Details
                  </h3>
                  <ul className="flex flex-col gap-2 sm:gap-5 text-[#FFFFFFCC] max-w-[300px]">
                    <li className="sm:text-2xl">
                      <a
                        className="flex gap-2 sm:gap-5"
                        href={"tel:+16506698336"}
                      >
                        <Image
                          alt="icon"
                          src={
                            imageResolver(data?.officeDetails[0].img).path || ""
                          }
                          width={28}
                          height={28}
                          className="object-contain h-auto sm:w-[28px] w-[18px]"
                        />
                        <p className="font-customNormal text-[2.511rem] leading-[3.2rem]">
                          {data?.officeDetails[0].link}
                        </p>
                      </a>
                    </li>
                    <li className="sm:text-2xl">
                      <a
                        className="flex gap-2 sm:gap-5"
                        href={`mailto:${data?.officeDetails[1].link}`}
                      >
                        <Image
                          alt="icon"
                          src={
                            imageResolver(data?.officeDetails[1].img).path ||
                            "/"
                          }
                          width={28}
                          height={28}
                          className="object-contain h-auto sm:w-[28px] w-[18px]"
                        />
                        <p className="font-customNormal text-[2.511rem] leading-[3.2rem]">
                          {data?.officeDetails[1].link}
                        </p>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col items gap-5 sm:gap-10 w-[420px] mt-12">
                  <h3 className="font-semibold text-[2.65rem] leading-[3.988rem]">
                    Social Media
                  </h3>
                  <ul className="flex gap-5 text-[#FFFFFFCC] max-w-[300px]">
                    <li>
                      <Link className="flex gap-2 sm:gap-5" href="/">
                        <svg
                          width="32"
                          height="32"
                          viewBox="0 0 32 32"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M2.59277 16.266C2.59428 22.6373 7.22731 28.0622 13.5199 29.0607V20.009H10.2341V16.266H13.5238V13.4167C13.3767 12.0666 13.8379 10.721 14.7822 9.74492C15.7265 8.76882 17.0561 8.26338 18.4103 8.36568C19.3824 8.38138 20.352 8.46795 21.3115 8.62471V11.8095H19.6744C19.1108 11.7356 18.5442 11.9218 18.1342 12.3154C17.7242 12.7091 17.5151 13.2676 17.5659 13.8338V16.266H21.1547L20.581 20.0103H17.5659V29.0607C24.3712 27.9853 29.1433 21.7701 28.425 14.9179C27.7068 8.06568 21.7496 2.97521 14.8692 3.33429C7.9888 3.69336 2.59387 9.37629 2.59277 16.266Z"
                            fill="white"
                          />
                        </svg>
                      </Link>
                    </li>
                    <li>
                      <Link className="flex gap-5" href="/">
                        <svg
                          width="32"
                          height="32"
                          viewBox="0 0 32 32"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M15.5791 27.9734C12.3931 27.9734 12.0175 27.9566 10.7741 27.9022C9.80457 27.8703 8.84754 27.6732 7.94427 27.3194C6.38143 26.7112 5.14565 25.4749 4.53804 23.9119C4.19782 23.0053 4.01431 22.0475 3.99538 21.0794C3.92285 19.8386 3.92285 19.432 3.92285 16.2705C3.92285 13.0754 3.93969 12.7024 3.99538 11.4656C4.01473 10.4988 4.19823 9.54228 4.53804 8.63697C5.14499 7.07183 6.38278 5.8345 7.94815 5.22815C8.85299 4.8865 9.80972 4.70251 10.7767 4.6842C12.0136 4.61426 12.4203 4.61426 15.5791 4.61426C18.7911 4.61426 19.1602 4.63109 20.3841 4.6842C21.3536 4.70267 22.3129 4.88664 23.2205 5.22815C24.7854 5.83519 26.0229 7.07228 26.6306 8.63697C26.9765 9.55547 27.161 10.5269 27.1758 11.5083C27.2483 12.749 27.2484 13.1544 27.2484 16.3146C27.2484 19.4747 27.2302 19.8892 27.1758 21.1157C27.1565 22.0847 26.9726 23.0434 26.6319 23.9507C26.0227 25.5149 24.7851 26.7516 23.2205 27.3595C22.3142 27.6991 21.3569 27.8826 20.3893 27.9022C19.1524 27.9734 18.747 27.9734 15.5791 27.9734ZM15.5351 6.66447C12.3672 6.66447 12.0382 6.68001 10.8013 6.7357C10.0631 6.74548 9.33198 6.88172 8.63976 7.13849C7.61757 7.52963 6.80872 8.33519 6.41341 9.35577C6.15466 10.0555 6.0184 10.7946 6.01062 11.5407C5.94198 12.7957 5.94198 13.1246 5.94198 16.2705C5.94198 19.3789 5.95363 19.7558 6.01062 21.003C6.02221 21.7415 6.15839 22.4727 6.41341 23.1659C6.8093 24.1858 7.61801 24.9907 8.63976 25.3819C9.33151 25.6403 10.0629 25.7766 10.8013 25.7846C12.055 25.8572 12.3853 25.8572 15.5351 25.8572C18.7121 25.8572 19.041 25.8416 20.2675 25.7846C21.0063 25.7757 21.738 25.6394 22.4304 25.3819C23.4464 24.9873 24.25 24.1842 24.6451 23.1685C24.9034 22.4681 25.0396 21.7287 25.0479 20.9823H25.0621C25.1178 19.7441 25.1178 19.4138 25.1178 16.2498C25.1178 13.0858 25.1036 12.7529 25.0479 11.5161C25.0363 10.7784 24.9001 10.048 24.6451 9.35577C24.2509 8.33853 23.4472 7.53389 22.4304 7.13849C21.7381 6.88042 21.0063 6.74415 20.2675 6.7357C19.0151 6.66447 18.6875 6.66447 15.5351 6.66447ZM15.5791 22.2528C13.1572 22.2544 10.9728 20.7967 10.0448 18.5596C9.11677 16.3226 9.62783 13.7467 11.3396 12.0334C13.0515 10.3201 15.6269 9.80683 17.8647 10.7329C20.1026 11.659 21.5622 13.8421 21.5627 16.2641C21.5591 19.568 18.8831 22.2464 15.5791 22.2528ZM15.5791 12.376C13.4333 12.376 11.6937 14.1156 11.6937 16.2615C11.6937 18.4073 13.4333 20.1469 15.5791 20.1469C17.725 20.1469 19.4645 18.4073 19.4645 16.2615C19.4596 14.1177 17.7229 12.381 15.5791 12.376ZM21.7958 11.4526C21.0257 11.4497 20.4034 10.8239 20.4048 10.0539C20.4063 9.2838 21.0309 8.66029 21.801 8.66029C22.571 8.66029 23.1957 9.28379 23.1971 10.0539C23.1975 10.4254 23.0499 10.7818 22.7869 11.0442C22.524 11.3067 22.1673 11.4536 21.7958 11.4526Z"
                            fill="white"
                          />
                        </svg>
                      </Link>
                    </li>
                    <li>
                      <Link className="flex gap-5" href="/">
                        <svg
                          width="32"
                          height="32"
                          viewBox="0 0 32 32"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M25.966 9.38498C27.127 8.6909 27.9957 7.59799 28.4099 6.31032C27.3189 6.95763 26.1253 7.41362 24.8806 7.65856C23.155 5.83309 20.4208 5.38886 18.206 6.57408C15.9912 7.7593 14.8439 10.2806 15.4054 12.729C10.9366 12.5047 6.77323 10.3938 3.95116 6.92162C2.47837 9.46194 3.231 12.7093 5.6711 14.3428C4.78874 14.3144 3.92594 14.0755 3.15464 13.646C3.15464 13.6693 3.15464 13.6926 3.15464 13.7159C3.15515 16.3621 5.02013 18.6415 7.61382 19.1659C6.79537 19.3886 5.93687 19.4213 5.10383 19.2617C5.83325 21.5247 7.91889 23.075 10.2961 23.1213C8.32722 24.6665 5.89578 25.5045 3.39295 25.5004C2.94933 25.5011 2.50605 25.4756 2.06543 25.424C4.607 27.0572 7.56508 27.9241 10.5862 27.921C14.7892 27.9499 18.8285 26.2929 21.8004 23.3207C24.7724 20.3485 26.4291 16.3091 26.3998 12.1061C26.3998 11.8652 26.3942 11.6256 26.383 11.3873C27.4715 10.6006 28.411 9.62607 29.1572 8.50947C28.1431 8.95896 27.0675 9.25407 25.966 9.38498Z"
                            fill="white"
                          />
                        </svg>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap md:gap-0 gap-2">
            {data?.importantLinks?.map((item, index) => (
              <Link
                href={item.link}
                key={index}
                className={`${
                  index + 1 !== data?.importantLinks.length &&
                  "border-r border-[#CACDD8]"
                } text-[#FFFFFFCC] font-customNormal text-[2.3rem] leading-[3.5rem] pr-2  py-1 md:px-7`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      {/* lower section */}
      <div className="py-[2.7rem] bg-[#AF7D44] lg:px-32 md:px-20 sm:px-12 px-5 text-center text-white flex items-center justify-center">
        <p className="font-customNormal text-[2.1rem]">
          © 2024 Dentique Billing Solutions | All rights reserved | Powered by:
          <a
            href="https://vigorant.com/"
            target="_blank"
            rel="noreferrer noopener"
            className="pl-1"
          >
            Vigorant
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
