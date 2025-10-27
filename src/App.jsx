import "./App.css";
import React from "react";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Service from "./pages/servi/Service.jsx";
import Port from "./pages/port/Port.jsx";
import Experiences from "./pages/experiences/Experiences.jsx";
import Contact from "./pages/contact/Contact.jsx";
import Footer from "./components/footer/Footer.jsx";

export default function App() {
  return (
    <div className="bg-background text-white scroll-smooth">
      <Navbar />

      <section id="home">
        <Home />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="services">
        <Service />
      </section>

      <section id="pricing">
        <Port />
      </section>

      <section id="experiences">
        <Experiences />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <section id="footer">
        <Footer />
      </section>
    </div>
  );
}
