import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import styled from "styled-components";
import { framboise, lavande, noix, pina_collada } from "../assets/imports";
import { motion } from "framer-motion";

const CProduits = styled.div`
  margin: 1rem 6rem;
  padding: 1rem 5rem;
  border-radius: 5px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  flex-direction: column;
  gap: 1rem;
  background: linear-gradient(55deg, pink, chocolate, pink);

  p {
    font-size: 13px;
  }

  .content__text {
    color: #fff;
    .subTitle {
      color: black;
    }
  }

  .content__listes-container {
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .card__content {
    width: 230px;
    height: 400px;

    img {
      width: 100%;
      height: 250px;
      border-radius: 6px;
    }

    .descriptions {
      padding: 1rem 0.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 0.5rem;
      background: #fff;
      margin: 0.5rem;

      p {
        text-align: center;
      }
    }
  }

  @media screen and (max-width: 1050px) {
    margin: 1.5rem;
    padding: 1rem 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;

    .content__listes-container {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  }

  @media screen and (max-width: 750px) {
    margin: 1rem;
    padding: 1rem 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;

    .content__listes-container {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      flex-wrap: nowrap;
      gap: 0.5rem;
    }
  }
`;

const Produits = () => {
  return (
    <CProduits id="produits">
      <div className="content__text">
        <h1 className="subTitle">Nos glaces, nos plaisirs</h1>
        <p>
          Parce que chaque client est unique, nous proposons une large gamme de
          glaces et sorbets faites maisons:
        </p>
      </div>

      <div className="content__listes-container">
        <div className="card__content">
          <img src={framboise} alt="Crème glacée au framboise" />
          <div className="descriptions">
            <h4>Glace évenementielles</h4>
            <p>
              Sorbets fruits <FaArrowRight /> compositions de mangues fraîches,
              citron bio, fraise gariguette.
            </p>
            <h4>Prix: $300/50prs</h4>
          </div>
        </div>

        <div className="card__content">
          <img src={noix} alt="Glace vanille, chocolat, noix" />
          <div className="descriptions">
            <h4>Glage vanille-choco-noix</h4>
            <p>
              Glace artisanales <FaArrowRight /> compositions de vanille, de
              chocolat et de noix
            </p>
            <h4>Prix: $5/pers</h4>
          </div>
        </div>

        <div className="card__content">
          <img src={pina_collada} alt="Glace Pina-Collada" />
          <div className="descriptions">
            <h4>Pina-Collada</h4>
            <p>
              Glace artisanales <FaArrowRight /> Glace Lavande, vanille
            </p>
            <h4>Prix: $12/pers</h4>
          </div>
        </div>

        <div className="card__content">
          <img src={lavande} alt="Glace vanille, chocolat, noix" />
          <div className="descriptions">
            <h4>Edition spéciales</h4>
            <p>
              Parfums saisonniers et créations ephémères. <FaArrowRight />{" "}
              compositions: Lavande, vanille.
            </p>
            <h4>Prix: $20/pers</h4>
          </div>
        </div>
      </div>
    </CProduits>
  );
};

export default Produits;
