import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  width: 1000px;
  max-width: 1000px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  align-items: center;
  gap: 32px;
  justify-content: space-between;
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Heading = styled.h1`
  font-size: 24px;
  line-height: 29px;
  letter-spacing: -5%;
  color: ${colors.secondary01};
  font-weight: 500;
`;
export const Text = styled.p`
  font-size: 16px;
  line-height: 150%;
  color: ${colors.primary01};
  letter-spacing: 0%;
`;
