import React from "react";
import styled from "styled-components";
import { color_secondary } from "../styles/GlobalStyle";
import { caramel, marchand, yummy } from "../assets/imports";

const CActualites = styled.div`
  margin: 1rem 6rem;
  border-radius: 10px;
  background: #f3f3f3;
  padding: 1rem;
  h2 {
    font-size: 16px;
    color: purple;
    margin-bottom: 1rem;
  }

  .card__container {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    flex-direction: row;
  }

  .card__content1 {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 3rem;
    background-image: url(${caramel});
    background-size: cover;
    width: 49%;
    height: 400px;
    border-radius: 10px;
    color: #fff;

    .description {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 2rem;
      background: rgb(0, 0, 0, 0.7);
      padding: 1rem 2rem;
      margin: 1rem;
      border-radius: 5px;
      p {
        font-size: 15px;
      }
    }
  }

  h3 {
    font-family: "Inter Medium";
    letter-spacing: 01px;
  }

  .card__content2 {
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 1rem;
    background-image: url(${marchand});
    height: 400px;
    border-radius: 10px;

    .description {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 2rem;
      background: rgb(0, 0, 0, 0.7);
      padding: 1rem 2rem;
      margin: 1rem;
      border-radius: 5px;
      color: #fff;
      font-size: 14px;
      text-align: center;
      letter-spacing: 0.2px;
    }
  }

  @media screen and (max-width: 1050px) {
    h1,
    h2 {
      text-align: center;
    }
    margin: 1rem;

    .card__container {
      text-align: center;
      align-items: flex-start;
    }
  }

  @media screen and (max-width: 800px) {
    margin: 1rem;

    .card__container {
      text-align: center;
      align-items: center;
      justify-content: center;
      flex-direction: column;
    }

    .card__content1,
    .card__content2 {
      width: 100%;
      margin: 0.5rem 0;
      background-position: center;
      background-size: auto;
    }
  }
`;

const Actualites = () => {
  return (
    <CActualites id="actualites">
      <h1 className="subTitle">Actualités</h1>
      <h2>"Nos saveurs, Nos nouvelles"</h2>

      <div className="card__container">
        <div className="card__content1">
          <div className="description">
            <h3>Nouveautés de la saison</h3>
            <p>La glace au caramel beurre salé</p>
          </div>
        </div>

        <div className="card__content2">
          <div className="description">
            <h3>Nouvelles</h3>
            Gélato-Bella Présent au marché gourmand de Paris pendant la vitrine
            de Paris le 25 septembre 2025, Venez nous visiter.
          </div>
        </div>
      </div>
    </CActualites>
  );
};

export default Actualites;
