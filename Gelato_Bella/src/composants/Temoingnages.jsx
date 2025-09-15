import React from "react";
import styled from "styled-components";
import { color_secondary } from "../styles/GlobalStyle";
const CTemoingnages = styled.div`
  margin: 1rem 6rem;

  .section {
    background: #8a8af3;
    padding: 1rem 2rem;
    border-radius: 50px;
    margin: 0.5rem;

    span {
      border-bottom: 1px solid #000;
    }
  }

  @media screen and (max-width: 1050px) {
    margin: 1rem;

    h1 {
      text-align: center;
    }
  }

  @media screen and (max-width: 800px) {
    margin: 1rem;
  }
`;

const Section = styled.div`
  background: #8a8af3;
  padding: 0.5rem 2rem;
  border-radius: 50px;
  margin: 0.5rem;

  ${(props) =>
    props.name === "kharim"
      ? "background: pink; text-align: right; color: " + color_secondary
      : props.name === "julie"
      ? "background: #8a8af3; text-align: left; color: #fff"
      : "background: chocolate; text-align: left; color: #fff"};

  p {
    font-size: 15px;
    padding: 0.3rem 0;
  }

  span {
    border-bottom: 1px solid #fff;

    ${(props) => (props.name === "kharim" ? "border-color: #000" : "#fff")};
  }
`;

const Temoingnages = () => {
  return (
    <CTemoingnages id="temoignages">
      <h1 className="subTitle">Ils ont goutés, ils ont adorés</h1>
      <Section name="julie">
        <p>
          "C'est la meilleur glace que j'ai jamais mangée de ma vie! On sent
          vraiment la qualitée des ingrédiens".
        </p>
        <span>Julie - Cliente fidèle</span>
      </Section>

      <Section name="kharim">
        <p>
          "Leurs sorbets à la mangue est incroyable, c'est comme croquet dans un
          fruit frais"
        </p>
        <span>Karim - Passionné de glace</span>
      </Section>

      <Section name="thomas">
        <p>
          "Nous avons fait appel à Gelato-Bella pour notre mariage. Un succès
          garanti auprès de nos invités!".
        </p>
        <span>Clara & Thomas - Ayant commandé pour leurs mariage.</span>
      </Section>
    </CTemoingnages>
  );
};

export default Temoingnages;
