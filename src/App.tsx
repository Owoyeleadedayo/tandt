import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import About from "./pages/About";
// import Preloader from "./components/Preloader";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <BrowserRouter>
        {/* <Preloader /> */}
        <main className="bg-slate-100 ">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
          <Footer />
        </main>
      </BrowserRouter>
    </>
  );
}

export default App;
