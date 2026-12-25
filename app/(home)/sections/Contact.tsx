import Frame from "@/app/components/Frame";
import BlankForm from "../(components)/BlankForm";

const Contact = () => {
  return (
    <section id="contact" className="bg-crimson pb-20 pt-[5.5rem] text-white md:pb-36 md:pt-36">
      <Frame>
        <h2 className="display">Fill the blank</h2>
        <BlankForm />
      </Frame>
    </section>
  );
};

export default Contact;
