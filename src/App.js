import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { NavBar } from "./components/NavBar";
import { Banner } from "./components/Banner";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { About } from "./components/about/About";
import { Highlights } from "./components/Highlights";
import { Blog } from "./components/Blog";
import { VideoResume } from "./components/VideoResume";

function App() {
  return (
    <div className="App">
      <NavBar />
      <Banner />
      <About  />
      <Skills />
      <Projects />
      <Highlights />
      <Blog />
      <VideoResume />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
