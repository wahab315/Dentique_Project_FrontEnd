import Image from "next/image";

function ServiceCard({
  img,
  reverse,
  heading,
  secondPoints,
  firstPoints,
  firstPointHeading,
  secondHeading,
  tagline,
  thirdHeading,
  thirdPoints,
}) {
  return (
    <div>
      <div
        className={`flex ${
          reverse ? "lg:flex-row-reverse" : "lg:flex-row"
        } items-center justify-between   gap-[4rem]  lg:gap-[15rem] flex-col`}
      >
        <Image
          src={img}
          width={660}
          height={380}
          alt={heading}
          className="object-cover rounded-lg lg:w-1/2"
        />
        <div className="lg:w-1/2">
          <h3 className="text-[3.06rem] font-semibold">{heading}</h3>
          {tagline && (
            <h4 className="text-[1.7rem] mt-[.6rem] font-customNormal text-[#646A69]">
              {tagline}
            </h4>
          )}

          <div className="flex flex-col gap-5 ml-4 sm:ml-8 mb-10 mt-[3rem]">
            <div className="flex items-start max-w-[50rem] gap-2 sm:gap-4">
              <svg
                width="32"
                height="31"
                viewBox="0 0 32 31"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="sm:min-w-[3.5rem] min-w-[2rem] h-auto"
              >
                <path
                  d="M19.8496 12.7627L24.9442 18.4941L19.8496 24.2255"
                  stroke="#AF7D44"
                  strokeWidth="2.54728"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7.11133 6.39453V14.4995C7.11133 15.7278 7.58098 16.9059 8.41697 17.7744C9.25296 18.643 10.3868 19.1309 11.5691 19.1309H24.9423"
                  stroke="#AF7D44"
                  strokeWidth="2.54728"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="flex flex-col gap-2 mt-[.4rem]">
                <p className="font-semibold text-[2rem] leading-[3.2rem] font-customNormal">
                  {firstPointHeading}
                </p>
                <ul className="text-sm sm:text-lg ml-[1.8rem] text-[#646A69]">
                  {firstPoints?.map((bullet, key) => (
                    <li
                      key={key}
                      className="list-disc font-customNormal text-[1.7rem] leading-[2.4rem] mb-[.3rem]"
                    >
                      {bullet.point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex items-start max-w-[50rem] gap-2 sm:gap-4">
              <svg
                width="32"
                height="31"
                viewBox="0 0 32 31"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="sm:min-w-[3.5rem] min-w-[2rem] h-auto"
              >
                <path
                  d="M19.8496 12.7627L24.9442 18.4941L19.8496 24.2255"
                  stroke="#AF7D44"
                  strokeWidth="2.54728"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7.11133 6.39453V14.4995C7.11133 15.7278 7.58098 16.9059 8.41697 17.7744C9.25296 18.643 10.3868 19.1309 11.5691 19.1309H24.9423"
                  stroke="#AF7D44"
                  strokeWidth="2.54728"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="flex flex-col gap-2 mt-[.4rem]">
                <h5 className="font-semibold text-[2rem] leading-[3.2rem] font-customNormal">
                  {secondHeading}
                </h5>
                <ul className="text-sm sm:text-lg ml-[1.8rem] text-[#646A69]">
                  {secondPoints?.map((bullet, key) => (
                    <li
                      key={key}
                      className="list-disc font-customNormal text-[1.7rem] leading-[2.4rem] mb-[.3rem]"
                    >
                      {bullet.point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:ml-[0rem] ml-[.7rem] flex items-start gap-2 sm:gap-4">
        <svg
          width="32"
          height="31"
          viewBox="0 0 32 31"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="sm:min-w-[3.5rem] min-w-[2rem] h-auto"
        >
          <path
            d="M19.8496 12.7627L24.9442 18.4941L19.8496 24.2255"
            stroke="#AF7D44"
            strokeWidth="2.54728"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.11133 6.39453V14.4995C7.11133 15.7278 7.58098 16.9059 8.41697 17.7744C9.25296 18.643 10.3868 19.1309 11.5691 19.1309H24.9423"
            stroke="#AF7D44"
            strokeWidth="2.54728"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="flex flex-col gap-2 mt-[.4rem]">
          <h5 className="font-semibold text-[2rem] leading-[3.2rem] font-customNormal">
            {thirdHeading}
          </h5>
          <ul className="text-sm sm:text-lg ml-[1.8rem] text-[#646A69]">
            {thirdPoints?.map((bullet, key) => (
              <li
                key={key}
                className="list-disc font-customNormal text-[1.7rem] leading-[2.4rem] mb-[.3rem]"
              >
                {bullet.point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;
