import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import ThreeSceen from "./components/Cub_Sceen";
import Projects from "./components/Projects";
import "./App.css";

function App() {
  return (
    <>
      <ThreeSceen />
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
    </>
  );
}

export default App;
