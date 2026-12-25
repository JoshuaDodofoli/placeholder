'use client'
import MagneticRow from "@/app/components/MagneticRow";
import Rise from "@/app/components/Rise";
import { questions } from "@/app/utils/data";
import classNames from "classnames";
import { useId, useState } from "react";

// One answer open at a time. The first starts open so it's clear the rows can be opened.
const QuestionList = () => {
  const id = useId();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="border-b-2 border-ink">
      {questions.map(({ question, answer }, idx) => {
        const open = idx === openIdx;

        return (
          <MagneticRow key={question} className="border-t-2 border-ink">
            <h3>
              <button
                type="button"
                id={`${id}-question-${idx}`}
                aria-expanded={open}
                aria-controls={`${id}-answer-${idx}`}
                onClick={() => setOpenIdx(open ? null : idx)}
                className="flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-left outline-none text-2xl leading-[1.25] tracking-[-0.02em] md:py-6 md:text-[2rem]"
              >
                <Rise as="span" className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.35,1)] motion-reduce:transition-none group-data-active/row:translate-x-4">{question}</Rise>
                {/* A plus that turns into the cross of a blank. */}
                <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="2" className={classNames("mt-[0.1em] size-[1.05em] shrink-0 transition duration-500 ease-[cubic-bezier(0.16,1,0.35,1)] group-data-active/row:-translate-x-4 motion-reduce:transition-none", open && "rotate-[135deg] text-crimson group-data-active/row:text-blush")}>
                  <path d="M12 1V23M1 12H23" />
                </svg>
              </button>
            </h3>
            <div
              id={`${id}-answer-${idx}`}
              role="region"
              aria-labelledby={`${id}-question-${idx}`}
              inert={!open}
              className={classNames("grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.35,1)] motion-reduce:transition-none", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className="overflow-hidden">
                <p className={classNames("max-w-[560px] pb-7 pr-12 transition duration-500 ease-out group-data-active/row:translate-x-4 motion-reduce:transition-none", !open && "translate-y-4 opacity-0")}>{answer}</p>
              </div>
            </div>
          </MagneticRow>
        );
      })}
    </div>
  );
};

export default QuestionList;
