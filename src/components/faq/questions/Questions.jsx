"use client";
import React, { useState } from "react";
import QuestionAccordian from "./QuestionAccordian";

function Questions({ data, data1 }) {
  const [element, setElement] = useState(null);
  return (
    <section className="max-w-[100rem] mx-auto my-[8rem] flex flex-col gap-10 sm:gap-32 px-[2rem]">
      <div className="flex flex-col gap-5 sm:gap-10">
        <h1 className="font-semibold text-[4rem] customeSm:text-[4.482rem] leading-[4rem] customeSm:leading-[5rem] mb-[1.5rem]">
          Common Questions
        </h1>
        {data?.map((item, index) => (
          <QuestionAccordian
            ques={item.heading}
            ans={item.description}
            key={index}
            index={index}
            element={element}
            setElement={setElement}
          />
        ))}
      </div>
      <div className="flex flex-col gap-5 sm:gap-10 md:px-10">
        <h1 className="font-semibold text-[4rem] customeSm:text-[4.482rem] leading-[4rem] customeSm:leading-[5rem] mb-[1.5rem]">
          Technical Questions
        </h1>

        {data1?.map((item, index) => (
          <QuestionAccordian
            ques={item.heading}
            ans={item.description}
            key={index}
            index={+index + "n"}
            element={element}
            setElement={setElement}
          />
        ))}
      </div>
    </section>
  );
}

export default Questions;
