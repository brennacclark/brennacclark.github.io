// src/App.jsx
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./App.css";
import { Element } from "react-scroll";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import SectionDivider from "./components/SectionDivider";

// Google Analytics is loaded by the gtag script in index.html.
function App() {
  return (
    <div className="App">
      <Header />
      <main className="content-wrapper">
        <Element name="home" id="home">
          <Home />
        </Element>
        <SectionDivider />
        <Element name="about" id="about">
          <About />
        </Element>

        <SectionDivider />
        <Element name="projects" id="projects">
          <Projects />
        </Element>

        <SectionDivider />
        <Element name="contact" id="contact">
          <Contact />
        </Element>
      </main>
      <Footer />
    </div>
  );
}

export default App;
