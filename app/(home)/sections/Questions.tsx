import Frame from "@/app/components/Frame";
import Rise from "@/app/components/Rise";
import { questions } from "@/app/utils/data";

const Questions = () => {
  return (
    <section id="questions" className="py-[5.5rem] md:py-36">
      <Frame className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-4">
        <Rise as="h2" className="display">Fair<br />questions</Rise>
        <dl>
          {questions.map(({ question, answer }) => (
            <div key={question} className="border-t-2 border-ink pb-7 pt-5">
              <Rise as="dt" className="text-2xl leading-[1.25] tracking-[-0.02em] md:text-[2rem]">{question}</Rise>
              <dd className="mt-2 max-w-[560px]">{answer}</dd>
            </div>
          ))}
        </dl>
      </Frame>
    </section>
  );
};

export default Questions;
