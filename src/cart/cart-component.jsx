import React from "react";
import styled from "styled-components";

const Container = styled.section`
  min-height: 100vh;
  background-color: hsl(30, 38%, 92%);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const CardBox = styled.div`
  margin: 1em 2em;
  max-width: 700px;
  background-color: white;
  border-radius: 1.5em;
  overflow: hidden;
  display: flex;

  @media (max-width: 920px) {
    display: block;
    max-width: 400px;
  }
`;

const ImageWrapper = styled.div`
  flex: 0 0 45%;
  max-width: 350px;

  @media (max-width: 920px) {
    flex: none;
    width: 100%;
    max-width: 100%;
  }
`;

const DesktopImage = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  min-height: 450px;
  object-fit: cover;

  @media (max-width: 920px) {
    display: none;
  }
`;

const MobileImage = styled.img`
  display: none;

  @media (max-width: 920px) {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const CardText = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  padding: 1.5em 2em;
  flex: 1;
`;

const Product = styled.p`
  font-family: "Inter", sans-serif;
  font-size: 14px;
  color: #fc2947;
  background-color: #fc29471a;
  display: inline-block;
  padding: 10px;
  line-height: 130%;
  font-weight: 500;
  border-radius: 6px;
  margin-bottom: 0.5em;
`;

const ProductTitle = styled.h2`
  max-width: 100%;
  font-size: 22px;
  font-weight: 700;
  font-family: "Inter", sans-serif;
  line-height: 1.3;
  margin: 0.6em 0 0.7em 0;

  @media (max-width: 920px) {
    font-size: 19px;
  }
`;

const Description = styled.p`
  font-family: "Inter", sans-serif;
  width: 100%;
  font-size: 16px;
  line-height: 150%;
  color: #434343;
  font-weight: 400;
  margin-bottom: 1.5em;

  @media (max-width: 920px) {
    font-size: 14px;
  }
`;

const PriceWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5em;
  margin-bottom: 1em;
`;

const GreenPrice = styled.span`
  font-size: 24px;
  font-weight: 600;
  font-family: "Inter", sans-serif;
  color: #009e69;
`;

const StrikePrice = styled.span`
  font-family: "Inter", sans-serif;
  font-size: 16px;
  color: #999;
  text-decoration: line-through;
`;

const AddToCartButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #009e69;
  width: 100%;
  padding: 1em;
  color: white;
  border: 0;
  border-radius: 8px;
  outline: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
  font-family: "Inter", sans-serif;
  font-size: 16px;
  font-weight: 500;

  &:hover {
    background-color: #007951;
  }
`;

const CartIcon = styled.img`
  margin-right: 0.5em;
  width: 20px;
  height: 20px;
`;

const ButtonText = styled.span`
  font-family: "Inter", sans-serif;
  font-size: 16px;
  color: white;
`;

const ProductCard = () => {
  const handleAddToCart = () => {
    console.log("Added to cart!");
  };

  return (
    <Container>
      <CardBox>
        <ImageWrapper>
          <DesktopImage src="/image-2.png" alt="MERN Development Course" />
          <MobileImage src="/image-2.png" alt="MERN Development Course" />
        </ImageWrapper>
        <CardText>
          <div>
            <Product>Aptitude Guru Hem</Product>
            <ProductTitle>Full-Stack MERN Development</ProductTitle>
            <Description>
              Master full-stack development using MongoDB, Express.js, React,
              and Node.js. Build scalable web applications through hands-on
              projects, real-world scenarios.
            </Description>
          </div>
          <div>
            <PriceWrapper>
              <GreenPrice>₹3,000</GreenPrice>
              <StrikePrice>₹5,000</StrikePrice>
            </PriceWrapper>
            <AddToCartButton onClick={handleAddToCart}>
              <CartIcon src="https://bit.ly/3Q6Adni" alt="Cart icon" />
              <ButtonText>Add to Cart</ButtonText>
            </AddToCartButton>
          </div>
        </CardText>
      </CardBox>
    </Container>
  );
};

export default ProductCard;
