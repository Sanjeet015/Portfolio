
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import Contact from "./Contact";
import About from "./sections/About";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";



function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Projects />
        <Skills/>
        <About/>
        <Contact/>

        {/* {[
          { id: "github-activity", title: "GitHub Activity" },
        ].map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="min-h-96 border-t border-border py-20"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
              <h2 className="font-serif text-4xl">
                {section.title}
              </h2>
            </div>
          </section>
        ))} */}

      </main>
      <Footer/>
    </>
  );
}

export default App;
