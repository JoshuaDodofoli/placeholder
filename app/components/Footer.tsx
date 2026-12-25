import Frame from "./Frame";
import SocialLinks from "./SocialLinks";
import Wordmark from "./Wordmark";

const Footer = () => {
  return (
    <footer className="bg-white pb-6 pt-8 text-ink">
      <Frame>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2">
          <SocialLinks />
          <p>Placeholder. Still not finished.</p>
        </div>
        <Wordmark name="placeholderSmall" className="mt-32 w-full text-cobalt md:hidden" />
        <Wordmark name="placeholder" className="mt-40 hidden w-full text-cobalt md:block" />
      </Frame>
    </footer>
  );
};

export default Footer;
