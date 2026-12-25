import Frame from "@/app/components/Frame";
import DraftWall from "../(components)/DraftWall";

const Drafts = () => {
  return (
    <section id="drafts" className="overflow-hidden bg-blush pb-14 pt-[5.5rem] lg:pb-10 lg:pt-36">
      <Frame>
        <h2 className="display">Drafts</h2>
        <p className="mt-4 max-w-[360px]">Things that didn’t make it, haven’t yet, or never will.</p>
        <DraftWall />
      </Frame>
    </section>
  );
};

export default Drafts;
