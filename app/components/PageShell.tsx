import Footer from "./Footer";

// Shared by the homepage and the project pages.
const PageShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="overflow-x-clip">
      {children}
      <Footer />
    </div>
  );
};

export default PageShell;
