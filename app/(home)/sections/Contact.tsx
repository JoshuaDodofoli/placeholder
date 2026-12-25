import Frame from "@/app/components/Frame";
import Rise from "@/app/components/Rise";
import BlankForm from "../(components)/BlankForm";

const Contact = () => {
  return (
    <section id="contact" className="bg-crimson pb-20 pt-[5.5rem] text-white md:pb-36 md:pt-36">
      <Frame>
        <Rise as="h2" className="display">Fill the blank</Rise>
        <BlankForm />
      </Frame>
    </section>
  );
};

export default Contact;
