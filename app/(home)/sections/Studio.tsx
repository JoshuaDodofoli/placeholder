import Blank from "@/app/components/Blank";
import Frame from "@/app/components/Frame";
import Rise from "@/app/components/Rise";
import Handwriting from "@/app/components/Handwriting";

const Studio = () => {
  return (
    <section id="about" className="bg-plum py-[5.5rem] text-white lg:pb-24 lg:pt-[100px]">
      <Frame className="grid gap-8 lg:grid-cols-2 lg:gap-4">
        <Rise as="h2" className="display lg:pt-10">Who fills<br />the blanks</Rise>
        <div>
          <Blank className="@container aspect-[358/260] lg:aspect-[688/440]">
            <Handwriting className="left-[14%] top-[38%] -rotate-[6deg] text-[13cqw] text-blush md:left-[16%]">faces go here</Handwriting>
          </Blank>
          <p className="mt-6 max-w-[480px]">
            Placeholder gives your unfinished work a home. We use AI generated images to explore, test and iterate on ideas, to build without overthinking and evolve without permission.
          </p>
        </div>
      </Frame>
    </section>
  );
};

export default Studio;
