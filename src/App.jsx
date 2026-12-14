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

// Google Analytics is loaded by the gtag script in index.html.
function App() {
  return (
    <div className="App">
      <Header />
      <main className="content-wrapper">
        <Element name="home">
          <Home />
        </Element>
        <img src="/spacer.svg" alt="" className="section-divider" />
        <Element name="about">
          <About />
        </Element>

        <img src="/spacer.svg" alt="" className="section-divider" />
        <Element name="projects">
          <Projects />
        </Element>

        <img src="/spacer.svg" alt="" className="section-divider" />
        
        <Element name="contact">
          <Contact />
        </Element>
      </main>
      <Footer />
    </div>
  );
}

export default App;
