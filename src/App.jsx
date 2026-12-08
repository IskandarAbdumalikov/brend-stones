
import { useState } from "react";

import Header from "./components/layout/Header/Header";
import Hero from "./components/home/Hero/Hero";
import Services from "./components/home/Services/Services";
import Projects from "./components/home/Projects/Projects";
import About from "./components/home/About/About";
import Contact from "./components/home/Contact/Contact";
import Footer from "./components/layout/Footer/Footer";
import Calculator from "./components/home/Calculator/Calculator";

function App() {
  const [language, setLanguage] = useState("uz");

  return (
    <>
      <Header
        language={language}
        onLanguageChange={setLanguage}
      />

      <main>
          <Hero language={language} />
          <Services language={language} />
          <Calculator language={language} />
          <Projects language={language} />
          <About language={language} />
          <Contact language={language} />
      </main>

      <Footer language={language} />
    </>
  );
}

export default App;
