import { createGlobalStyle } from "styled-components";

export const font_family = "Inter";
export const color_primary = "lightgrey";
export const color_secondary = "#121212";
export const color_gold = "gold";

const GlobalStyle = createGlobalStyle`
  * {
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    font-family: ${font_family};
  }

  .button {
    padding: 0.5rem 1rem;
    cursor: pointer;
    border-radius: 4px;
    border: 1px solid transparent;
    outline: none;
  }

  .subTitle {
      padding: 1rem 0;
      font-family: "Ephesis";
      font-size: 40px;
    }
`;

export default GlobalStyle;
