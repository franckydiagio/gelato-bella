import React, { useState } from "react";
import styled from "styled-components";
import { creme_glace } from "../assets/imports";
import Formulaire from "./Formulaire";
import { motion } from "framer-motion";

const Separator = styled.div`
  height: 4.5rem;
`;

const AContainer = styled.div`
  padding: 1rem 6rem;
  display: flex;
  align-items: center;
  justify-content: space-between;

  .titre {
    letter-spacing: 2px;
    font-size: 70px;
    background: linear-gradient(60deg, black, chocolate);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-family: "Great Vibes";
  }

  .slogan {
    color: purple;
    font-size: 20px;
  }

  p {
    font-size: 15px;
    max-width: 100%;
  }

  .section__image img {
    width: 120%;
    border-radius: 0px;
  }

  .section__text {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    flex-direction: column;
    gap: 1.5rem;
  }

  @media screen and (max-width: 850px) {
    flex-direction: column;
    justify-content: center;
    align-items: center;
    display: flex;
    padding: 1rem 1rem;

    .section__image img {
      margin-top: 2rem;
      width: 100%;
    }

    .section__text {
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;

      h1 {
        font-size: 50px;
      }

      .slogan {
        font-family: 15px;
      }
    }
  }

  @media screen and (max-width: 500px) {
    .section__text {
      h1 {
        font-size: 40px;
      }

      p {
        font-size: 15px;
      }
    }
  }
`;

const Button = styled.button`
  background: orangered;
  transition: 0.5s ease;
  color: #fff;

  &:hover {
    background: transparent;
    border-color: orangered;
    color: orangered;
  }
`;

const Accueil = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Separator id="accueil"></Separator>
      <AContainer>
        <motion.div
          initial={{ rotate: 45, opacity: 0 }}
          whileInView={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="section__text"
        >
          <h1 className="titre">Gelato-Bella</h1>
          <p className="slogan">"Le goût authentique des glaces artisanales"</p>
          <p>
            Chez Gelato-Bella, nous fabriquons chaques jours des glaces 100%
            artisanales à base d'ingrédiens frais, locaux et de saison.
            Découvrez des parfums uniques qui reveillent vos papilles, entre
            traditions italiennes et créativités gourmandes.
          </p>

          <Button className="button" onClick={() => setShowModal(true)}>
            Découvrez nos parfum -Nous envoyer un message
          </Button>

          <Formulaire show={showModal} onClose={() => setShowModal(false)} />
        </motion.div>

        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="section__image"
        >
          <img src={creme_glace} alt="" />
        </motion.div>
      </AContainer>
    </>
  );
};

export default Accueil;
