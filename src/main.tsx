import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PreLoader from "./components/PreLoader";
import "remixicon/fonts/remixicon.css";
import "animate.css";
import AOS from "aos";
import "aos/dist/aos.css"; // You can also use <link> for styles
// ..
AOS.init();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PreLoader />
    <div className="container mx-auto sm:px-10 md:px-10 xl:px-20 px-5">
      <Navbar />
      <App />
      <Footer />
    </div>
  </StrictMode>
);
