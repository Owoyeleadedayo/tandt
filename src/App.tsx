import Footer from "./components/Footer";
import Header from "./components/Header";
// import Preloader from "./components/Preloader";
import Home from "./pages/Home";

function App() {
  return (
    <>
      {/* <Preloader /> */}
      <main className="bg-slate-100 ">
        <Header />
        <Home />


        {/* <Routes>
          <Route />
        </Routes> */}

        <Footer />
      </main>
    </>
  );
}

export default App;
