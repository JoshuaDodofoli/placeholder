import { fontVariables } from "../utils/fonts";
import Footer from "./Footer";

// Fonts, base text and footer shared by the homepage and the project pages.
const PageShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={`${fontVariables} overflow-x-clip bg-white font-text text-[1.0625rem] font-medium leading-[1.45] text-ink md:text-lg md:leading-[1.45]`}>
      {children}
      <Footer />
    </div>
  );
};

export default PageShell;
