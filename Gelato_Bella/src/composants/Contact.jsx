import React, { useState } from "react";
import {
  BiLogoFacebookCircle,
  BiLogoInstagram,
  BiLogoWhatsapp,
  BiLogoYoutube,
} from "react-icons/bi";
import { BsPhone } from "react-icons/bs";
import { CiLocationOn } from "react-icons/ci";
import { MdEmail } from "react-icons/md";
import styled from "styled-components";
import { pina_collada } from "../assets/imports";
import { Formulaire } from "./imports";

const CContact = styled.div`
  margin: 1rem 6rem;
  padding: 0.5rem;
  text-align: center;
  background-image: url(${pina_collada});
  background-size: cover;
  background-position: center;
  border-top-left-radius: 50px;
  border-top-right-radius: 50px;

  .entete {
    background: rgba(255, 255, 255, 0.5);
    padding: 0.5rem 1rem;
    border-top-left-radius: 50px;
    border-top-right-radius: 50px;
  }

  .message {
    background: orangered;
  }

  p {
    font-size: 14px;
  }

  h3 {
    color: purple;
    padding: 0.5rem 0;
  }

  .contact {
    padding: 1rem 2rem;

    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .contact__container {
    background-color: #e0a0ab;
    padding: 0.5rem 1rem;
    border-radius: 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    p {
      font-size: 14px;
      color: #000;
    }
  }

  @media screen and (max-width: 1050px) {
    margin: 1rem;
  }

  @media screen and (max-width: 800px) {
  }
`;

const Contact = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <CContact id="contact">
      <div className="entete">
        <h1 className="subTitle">Parlons Gourmandises</h1>
        <p>
          Une question? Une commande spéciale? une envie de glace?
          Contactez-nous, nous serons ravis de vous répondre!
        </p>
        <br />
        <button className="message button" onClick={() => setShowModal(true)}>
          Envoye nous un message
        </button>
        <Formulaire show={showModal} onClose={() => setShowModal(false)} />
      </div>
      <div className="contact">
        <div className="contact__container">
          <p>
            <CiLocationOn /> Adresse:
          </p>
          <p>12 rue des Gourmands, 75000 Paris</p>
        </div>

        <div className="contact__container">
          <p>
            <BiLogoFacebookCircle /> Facebook:
          </p>
          <p>GB - glaces_artisanales</p>
        </div>

        <div className="contact__container">
          <p>
            <MdEmail /> Email:
          </p>
          <p>contact@gelato-bella.fr</p>
        </div>
        <div className="contact__container">
          <p>
            <BiLogoInstagram /> Instagram:
          </p>
          <p>Gelato Bella</p>
        </div>
        <div className="contact__container">
          <p>
            <BiLogoYoutube /> Youtube:
          </p>
          <p>Gelato-Bella - iceCream</p>
        </div>
        <div className="contact__container">
          <p>
            <BsPhone /> Télephone:
          </p>
          <p>+261 38 57 559 93</p>
        </div>
        <div className="contact__container">
          <p>
            <BiLogoWhatsapp /> WhatsApp:
          </p>
          <p>+261 38 57 559 93</p>
        </div>
      </div>
      <br />
    </CContact>
  );
};

export default Contact;
