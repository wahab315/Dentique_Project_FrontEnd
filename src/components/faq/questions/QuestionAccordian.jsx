import React from "react";

function QuestionAccordian({ ques, ans, index, element, setElement }) {
  const isOpen = element === index;

  const handleClick = () => {
    if (isOpen) {
      setElement(null);
    } else {
      setElement(index);
    }
  };
  return (
    <div
      className={`sm:px-16 px-5  rounded-lg ${
        isOpen ? "bg-[#AF7D44]" : "bg-[#42424215]"
      } transition-all duration-500 flex flex-col gap-7 overflow-hidden cursor-pointer`}
      onClick={handleClick}
    >
      <div className="flex gap-[1rem] justify-between sm:pt-4 pt-6">
        <p
          className={`text-[2.6rem] max-w-[74rem] font-custom ${
            isOpen ? "text-white" : "text-black"
          } transition-colors duration-500`}
        >
          {ques}
        </p>
        {isOpen ? (
          <svg
            width="38"
            height="16"
            viewBox="0 0 38 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mt-[1.5rem]"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M19.0996 5.782L4.41698 15.3894C4.05455 15.6308 3.45612 15.625 3.08526 15.3779L0.506107 13.6599C0.13525 13.4128 0.12682 13.0106 0.48925 12.7692L18.4169 1.03575C18.6023 0.909338 18.8552 0.851877 19.0996 0.86337C19.3524 0.857623 19.5969 0.915084 19.7823 1.03575L37.7099 12.7692C38.0724 13.0106 38.0639 13.4128 37.6931 13.6599L35.1139 15.3779C34.7431 15.625 34.1446 15.6308 33.7822 15.3894L19.0996 5.782Z"
              fill="white"
            />
          </svg>
        ) : (
          <svg
            width="39"
            height="16"
            viewBox="0 0 39 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mt-[1.5rem]"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M33.9424 0.839576C34.3048 0.598241 34.9033 0.603987 35.2741 0.851068L37.8533 2.56914C38.2241 2.81622 38.2326 3.21845 37.8701 3.45978L19.9425 15.1933C19.7571 15.3197 19.5042 15.3771 19.2598 15.3656C19.0069 15.3714 18.7625 15.3139 18.5771 15.1933L0.649449 3.45978C0.287019 3.21845 0.295448 2.81622 0.666306 2.56914L3.24546 0.851068C3.61631 0.603987 4.21474 0.598241 4.57717 0.839576L19.2598 10.447L33.9424 0.839576Z"
              fill="#0B0B0B"
            />
          </svg>
        )}
      </div>
      <p
        className={`text-[2rem]  leading-[3.15rem] font-customNormal ${
          isOpen
            ? "text-white  sm:pb-4 pb-6 mb-[1rem]"
            : "text-black max-h-[0px]"
        } transition-all duration-500 `}
      >
        {ans}
      </p>
    </div>
  );
}

export default QuestionAccordian;
