import React from "react";
import styled from "styled-components";
import { color_primary, color_secondary } from "../styles/GlobalStyle";

const CFooter = styled.div`
  margin: 0;
  padding: 1rem 6rem;
  background-color: ${color_secondary};
  color: ${color_primary};

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  p {
    font-size: 15px;
  }

  @media screen and (max-width: 1050px) {
    flex-direction: column;
    text-align: center;
    font-size: 14px;
  }
`;

const Footer = () => {
  return (
    <CFooter>
      <p>@2025 - Gelato-Bella - Tous droits réservés.</p>
      <p>Mention légales | Politique de confidentialité | CGU</p>
      <p>Informations rapides: +261 38 57 559 93</p>
    </CFooter>
  );
};

export default Footer;
