import Frame from "@/app/components/Frame";
import Rise from "@/app/components/Rise";
import DraftWall from "../(components)/DraftWall";

const Drafts = () => {
  return (
    <section id="drafts" className="overflow-hidden bg-blush pb-14 pt-[5.5rem] lg:pb-10 lg:pt-36">
      <Frame>
        <Rise as="h2" className="display">Drafts</Rise>
        <p className="mt-4 max-w-[360px]">Things that didn’t make it, haven’t yet, or never will.</p>
        <DraftWall />
      </Frame>
    </section>
  );
};

export default Drafts;
