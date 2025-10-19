import styled from "@emotion/styled";
import colors from "../../styles/colors";

export const MainContainer = styled.div`
  width: 100%;
  height: 100vh;

  background: ${colors.primary01};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

export const InnerContainer = styled.div`
  width: 600px;
  height: 460px;
  max-width: 600px;
  max-height: 460px;
  margin: 0px auto;
  display: grid;
  border-radius: 8px;
  overflow: hidden;
  gap: 20px;
  background-color: ${colors.white};
  grid-template-columns: repeat(2, 1fr);
`;
export const ImageContainer = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px;
  gap: 32px;
`;

export const DescriptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const PriceContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;
export const Prices = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0px;
`;
export const Button = styled.button`
  padding: 16px 32px;
  justify-content: center;
  background: ${colors.primary02};
  color: ${colors.white};
  display: flex;
  font-size: 14px;
  font-weight: bold;
  line-height: 110%;
  border: none;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
`;

export const ProductName = styled.p`
  font-size: 12px;
  letter-spacing: 5px;
  font-weight: 500;
  line-height: 120%;
  color: ${colors.secondary01};
`;

export const Heading = styled.h1`
  font-size: 32px;
  line-hiegth: 100%;
  color: ${colors.black};
  font-family: "Fraunces";
  font-weight: bold;
`;
export const Description = styled.p`
  font-size: 14px;
  letter-spacing: 0px;
  font-weight: 500;
  color: ${colors.secondary01};
  line-height: 23px;
`;

export const NormalPrice = styled.span`
  font-size: 13px;
  letter-spacing: 0px;
  text-decoration: line-through;
  font-weight: 500;
  color: ${colors.secondary01};
  line-height: 120%;
`;
export const Price = styled.h1`
  font-size: 32px;
  line-hiegth: 100%;
  color: ${colors.primary02};
  font-family: "Fraunces";
  font-weight: bold;
`;
