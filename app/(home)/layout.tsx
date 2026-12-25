import Footer from "../components/Footer";
import { fontVariables } from "../utils/fonts";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${fontVariables} overflow-x-clip bg-white font-text text-[1.0625rem] font-medium leading-[1.45] text-ink md:text-lg md:leading-[1.45]`}>
      {children}
      <Footer />
    </div>
  );
}
