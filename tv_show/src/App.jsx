import React from "react";
import {
  Navbar,
  Header,
  About,
  Menu,
  Contact,
  Footer,
} from "./components/imports";
import "./global.css";

const App = () => {
  return (
    <div className="section__padding">
      <div className="vitrine__header">
        <Navbar />
        <Header />
      </div>

      <div className="vitrine__section">
        <About />
        {/* <Menu /> */}
      </div>

      <div className="vitrine__footer">
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default App;
