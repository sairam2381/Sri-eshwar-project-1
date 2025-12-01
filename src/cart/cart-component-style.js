// src/components/cart-component-style.js
import styled from "styled-components";

export const Container = styled.section`
  min-height: 100vh;
  background-color: var(--cream);
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const CardBox = styled.div`
  margin: 1em 2em;
  max-width: 400px;
  background-color: white;
  border-radius: 1.5em;

  @media (min-width: 650px) {
    display: flex;
    max-width: 700px;
  }
`;

export const ImgWrapper = styled.div``;

export const DesktopImg = styled.img`
  display: none;

  @media (min-width: 650px) {
    display: block;
    width: 900px;
    height: 100%;
    border-radius: 1.5em 0 0 1.5em;
  }
`;

export const MobileImg = styled.img`
  border-radius: 1em 1em 0 0;

  @media (min-width: 650px) {
    display: none;
  }
`;

export const CardText = styled.div`
  text-align: left;
  margin: 1.5em 2em;
`;

export const Product = styled.p`
  font-size: var(--text);
  color: var(--gray);
  letter-spacing: 0.3em;
  text-transform: uppercase;
  font-weight: 500;
  font-family: "Montserrat", sans-serif;
`;

export const ProductTitle = styled.h2`
  font-size: var(--head);
  font-weight: 700;
  font-family: "Fraunces", serif;
  line-height: 1;
  margin: 0.6em 0 0.7em 0;

  @media (min-width: 650px) {
    width: 80%;
  }
`;

export const Description = styled.p`
  width: 96%;
  font-size: var(--text);
  color: var(--gray);
  font-weight: 500;
  margin-bottom: 1.5em;
  font-family: "Montserrat", sans-serif;
`;

export const Price = styled.p`
  display: flex;
  align-items: center;
`;

export const GreenText = styled.span`
  margin-right: 0.3em;
  color: var(--darkGreen);
  font-size: var(--head);
  font-family: "Fraunces", serif;
  font-weight: 700;
`;

export const Strike = styled.span`
  text-decoration: line-through;
  font-family: "Montserrat", sans-serif;
`;

export const Button = styled.button`
  display: block;
  margin: 2em 0 1em 0;
  background-color: var(--darkGreen);
  width: 100%;
  padding: 1em 0;
  color: var(--white);
  border: 0;
  border-radius: 0.7em;
  cursor: pointer;

  &:hover {
    background-color: hsl(156, 24%, 24%);
  }
`;

export const BtnImg = styled.img`
  margin-right: 1em;
`;

export const BtnText = styled.span`
  color: white;
  font-family: "Montserrat", sans-serif;
`;
