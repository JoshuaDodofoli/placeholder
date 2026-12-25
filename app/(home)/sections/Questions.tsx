import Frame from "@/app/components/Frame";
import Rise from "@/app/components/Rise";
import QuestionList from "../(components)/QuestionList";

const Questions = () => {
  return (
    <section id="questions" className="py-[5.5rem] md:py-36">
      <Frame className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-4">
        <Rise as="h2" className="display">Fair<br />questions</Rise>
        <QuestionList />
      </Frame>
    </section>
  );
};

export default Questions;
