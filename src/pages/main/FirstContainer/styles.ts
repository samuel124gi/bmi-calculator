import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  width: 1000px;
  max-width: 1000px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
`;
export const ImageContainer = styled.div`
  width: 550px;
  height: 500px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  height: 100%;
  align-items: center;
`;

export const Heading = styled.h1`
  font-size: 48px;
  line-height: 110%;
  letter-spacing: -5%;
  color: ${colors.secondary01};
  font-weight: 500;
  padding-top: 50px;
`;
export const Text = styled.p`
  font-size: 16px;
  line-height: 150%;
  color: ${colors.primary01};
  letter-spacing: 0%;
`;
export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
export const LineContainer = styled.div`
  position: absolute;
  top: -80px;
  right: 0;
`;
