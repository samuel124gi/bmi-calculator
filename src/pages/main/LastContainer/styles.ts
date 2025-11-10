import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  width: 1000px;
  max-width: 1000px;
  margin: auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  gap: 30px;
  padding-bottom: 50px;
`;
export const FirstContiner = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 100px;
`;

export const Heading = styled.h1`
  font-size: 48px;
  line-height: 110%;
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
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  height: 100%;
`;
export const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.1);
  padding: 32px;
  width: 320px;
  border-radius: 16px;
`;
export const FlexContainer = styled.div`
  display: flex;
  gap: 16px;
`;
export const CardsContainer = styled.div`
  display: flex;
  gap: 32px;
`;
export const CardHeading = styled.h1`
  font-size: 20px;
  line-height: 150%;
  letter-spacing: -5%;
  color: ${colors.secondary01};
  font-weight: 500;
`;
export const SecondContiner = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 100px;
`;
export const ThirdContiner = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
`;
