import React from "react";
import styled from "styled-components";
import { color_primary } from "../styles/GlobalStyle";

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: ${({ show }) => (show ? "flex" : "none")};
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContainer = styled.form`
  background: white;
  padding: 20px;
  border-radius: 12px;
  width: 350px;
  max-width: 90%;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  text-align: center;
`;

const Button = styled.button`
  ${(props) =>
    props.type === "button"
      ? "color: #fff; background: #121212;"
      : "color: #fff; background: orangered"};
`;

const Table = styled.table`
  width: 100%;
  font-size: 15px;

  td {
    text-align: left;
  }

  h2 {
    padding: 1rem 0;
    text-align: center;
  }

  input,
  textarea {
    width: 100%;
    padding: 0.6rem 1rem;
    border: 1px solid ${color_primary};
    outline: none;
    border-radius: 4px;
  }
`;

const Formulaire = ({ show, onClose }) => {
  return (
    <Overlay show={show} onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <Table>
          <thead>
            <tr>
              <td colSpan={2}>
                <h2>Envoyer un message</h2>
              </td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <label htmlFor="email">Votre email</label>
              </td>
              <td>
                <input type="email" name="" required id="" />
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="message">Votre message</label>
              </td>
              <td>
                <textarea rows={3} cols={50}></textarea>
              </td>
            </tr>
            <tr>
              <td>
                <Button className="button" type="submit">
                  Envoyer
                </Button>
              </td>
              <td>
                <Button className="button" type="button" onClick={onClose}>
                  Annuler
                </Button>
              </td>
            </tr>
          </tbody>
        </Table>
      </ModalContainer>
    </Overlay>
  );
};

export default Formulaire;
