import React, { useState } from "react";
import styled from "styled-components";
import {
  color_gold,
  color_primary,
  color_secondary,
} from "../styles/GlobalStyle";
import { RiCloseLine, RiMenu3Line } from "react-icons/ri";

const NavContainer = styled.nav`
  position: fixed;
  width: 100%;
  padding: 1rem 6rem;
  background-color: ${color_secondary};
  color: ${color_primary};
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 1;

  .navbar__logo {
    font-size: 25px;
    font-weight: 600;
  }

  .navbar__links-container a,
  .navbar__menu a {
    text-decoration: none;
    color: ${color_primary};
    font-size: 15px;
    padding: 0 0.7rem;
    transition: 0.5s ease;

    &:hover {
      color: ${color_gold};
    }
  }

  .navbar__menu-container {
    display: none;
  }

  @media screen and (max-width: 1050px) {
    padding: 1rem 4rem;
  }

  @media screen and (max-width: 850px) {
    padding: 1rem 1rem;
    .navbar__links-container {
      display: none;
    }

    .navbar__menu-container {
      display: flex;
      svg {
        cursor: pointer;
      }
    }

    .navbar__menu {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2rem;
      flex-direction: column;
      position: fixed;
      top: 0;
      left: 0;
      background-color: #121212;
      width: 100%;
      height: 100vh;
    }
  }
`;

const Close = styled(RiCloseLine)`
  position: absolute;
  top: 23px;
  right: 13px;
  color: ${color_primary};
`;

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const Menu = (
    <>
      <a href="#accueil" onClick={() => setToggle(false)}>
        Accueil
      </a>
      <a href="#produits" onClick={() => setToggle(false)}>
        Produits
      </a>
      <a href="#temoignages" onClick={() => setToggle(false)}>
        Témoignages
      </a>
      <a href="#actualites" onClick={() => setToggle(false)}>
        Actualités
      </a>
      <a href="#contact" onClick={() => setToggle(false)}>
        Contact
      </a>
    </>
  );

  return (
    <NavContainer>
      <div className="navbar__logo">
        <p>Gelato-Bella</p>
      </div>

      <div className="navbar__links-container">{Menu}</div>

      <div className="navbar__menu-container">
        {toggle ? (
          <>
            <div className="navbar__menu">{Menu}</div>
            <Close onClick={() => setToggle(false)} />
          </>
        ) : (
          <RiMenu3Line onClick={() => setToggle(true)} />
        )}
      </div>
    </NavContainer>
  );
};

export default Navbar;
