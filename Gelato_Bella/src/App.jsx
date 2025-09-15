import React from "react";
import {
  Navbar,
  Accueil,
  Produits,
  Actualites,
  Temoingnages,
  Contact,
  Footer,
} from "./composants/imports";
import GlobalStyle from "./styles/GlobalStyle";

const App = () => {
  return (
    <>
      <GlobalStyle />

      <header>
        <Navbar />
      </header>

      <section>
        <Accueil />
        <Produits />
        <Temoingnages />
        <Actualites />
        <Contact />
      </section>

      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default App;
