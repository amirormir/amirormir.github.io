import Frame from "@/components/Frame";
import Footer from "@/components/Footer";
import Drop from "@/components/Drop";
import Capsule from "@/components/Capsule";
import Collabs from "@/components/Collabs";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Frame />
      <main>
        <Drop />
        <Capsule />
        <Collabs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
