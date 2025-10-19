import {
  Button,
  Description,
  DescriptionContainer,
  Heading,
  ImageContainer,
  InnerContainer,
  MainContainer,
  NormalPrice,
  Price,
  PriceContainer,
  Prices,
  ProductName,
  TextContainer,
} from "./styles";
import image from "../../assets/images/image-product-desktop.jpg";
import Cart from "../../assets/icons/icon-cart.svg";

const Main = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <ImageContainer src={image}></ImageContainer>
        <TextContainer>
          <DescriptionContainer>
            <ProductName>PERFUME</ProductName>
            <Heading>
              Gabrielle Essence Eau <br /> De Parfum
            </Heading>
            <Description>
              A floral, solar and voluptuous interpretation composed by Olivier
              Polge, Perfumer-Creator for the House of CHANEL.
            </Description>
          </DescriptionContainer>
          <PriceContainer>
            <Prices>
              <Price>$149.99</Price>
              <NormalPrice>$169.99</NormalPrice>
            </Prices>
            <Button>
              <Cart />
              Add to Cart
            </Button>
          </PriceContainer>
        </TextContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
