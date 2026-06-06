import "./index.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import { COFFEES, FEATURES, CONTACTS } from "./data";
import CoffeeCard from "./components/CoffeeCard/CoffeeCard";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";

function App() {
  return (
    <>
      <section id="top">
        <Navbar />
        <Hero />
      </section>

      <section id="menu">
        <h3>Our Favourite Drinks</h3>
        <div id="menu-card">
        { COFFEES.map( (item) => (<CoffeeCard key={item.name} {...item}/>))}
        </div>
      </section>

      <section id="about">
        <h3>Why Choose Us</h3>
        <div id="features">
          { FEATURES.map( (it) => (<About key={it.title} {...it}/>))}
        </div>
      </section>

      <section id="contact-section">
        <h3>Contact Us</h3>
        <div id="contacts">
          { CONTACTS.map( (item) => (<Contact {...item}/>))}
        </div>
      </section>
    </>
  );
}

export default App;
