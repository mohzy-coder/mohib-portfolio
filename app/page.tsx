import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Summary from "./components/Summary";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Hobbies from "./components/Hobbies";
import Footer from "./components/Footer";
import SiteInteractions from "./components/SiteInteractions";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Summary />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
        <Hobbies />
      </main>
      <Footer />
      <SiteInteractions />
    </>
  );
}
