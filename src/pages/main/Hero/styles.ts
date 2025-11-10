import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  display: flex;
  align-items: center;
  position: relative;
`;

export const BackgroundContainer = styled.div`
  height: 600px;
  width: 900px;
  background: ${colors.secondary05};
  z-index: -11;
  position: relative;
  border-bottom-right-radius: 32px;
`;

export const Container = styled.div`
  display: flex;
  width: 1200px;
  margin: 0px auto;
  max-width: 1200px;
  position: absolute;
  z-index: 11;
`;
export const InnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0px auto;
  gap: 24px;
  width: 1100px;
  margin: 0px auto;
  max-width: 1100px;
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;
export const FormContainer = styled.div`
  display: flex;
  width: 500px;
  max-width: 500px;
  flex-direction: column;
  gap: 32px;
  background: ${colors.white};
  border-radius: 16px;
  padding: 32px;
  z-index: 30;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.1);
`;
export const BottomContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 120px;
  height: 430px;
  justify-content: space-between;
`;

export const Heading = styled.h1`
  font-size: 64px;
  line-height: 110%;
  letter-spacing: -5px;
  font-weight: 500;
`;

export const Text = styled.h1`
  font-size: 16px;
  line-height: 150%;
  letter-spacing: 0px;
  font-weight: 400;
`;
export const FormHeading = styled.h1`
  font-size: 24px;
  line-height: 29px;
  letter-spacing: -5%;
  font-weight: 400;
`;
export const Radio = styled.input`
  // appearance: none;
  border: 1px solid ${colors.primary01};
  width: 31px;
  border-radius: 50%;
  height: 31px;
  &:checked {
    content: ".";
    font-size: 20px;
  }
  z-index: 20;
`;
export const InputContainer = styled.div`
  display: flex;
  gap: 24px;
  align-items: center;
  border: 1px solid ${colors.primary01};
  width: 180px;
  padding: 10px;
  border-radius: 12px;
`;
export const Input = styled.input`
  border: none;
  outline: none;
  width: 100px;
  height: 100%;
  background: transparent;
  font-size: 24px;
  line-height: 29px;
  letter-spacing: -5%;
  font-weight: 500;
  color: ${colors.secondary01};
`;
export const InputsContainer = styled.form`
  display: grid;
  width: 380px;
  gap: 24px;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
`;
export const ImperialInputsContainer = styled.div`
  display: grid;
  width: 380px;
  gap: 24px;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
`;
export const RadioContainer = styled.div`
  display: flex;
  align-items: center;
  z-index: 20;
  gap: 16px;
`;
export const RadiosContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 64px;
`;
export const Label = styled.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  line-height: 150%;
  color: ${colors.primary01};
`;
export const InputSideText = styled.label`
  font-size: 24px;
  line-height: 29px;
  letter-spacing: -5%;
  color: ${colors.secondary02};
`;
export const EmptyBmiResultContainer = styled.div`
  padding: 24px 32px;
  display: flex;
  justify-content: space-between;
  background: ${colors.secondary02};
  width: 100%;
  border-radius: 16px 64px 64px 16px;
  gap: 16px;
  flex-direction: column;
`;

export const BmiResultContainerHeader = styled.p`
  font-size: 24px;
  color: ${colors.white};
  line-height: 29%;
  letter-spacing: -5%;
  font-weight: 800;
`;

export const BmiResultContainerText = styled.p`
  font-size: 14px;
  line-height: 150%;
  color: ${colors.white};
  letter-spacing: 0px;
  font-weight: 400;
`;
export const FlexContainer = styled.div`
  display: flex;
  gap: 20px;
`;
export const FilledBmiResultContainer = styled.div`
  padding: 24px 32px;
  display: flex;
  justify-content: space-between;
  background: ${colors.secondary02};
  width: 100%;
  border-radius: 16px 64px 64px 16px;
  gap: 16px;
  align-items: center;
`;
export const SecondFilledBmiResultContainer = styled.div`
  padding: 24px 32px;
  display: flex;
  justify-content: space-between;
  background: ${colors.secondary02};
  width: 100%;
  border-radius: 16px 64px 64px 16px;
  gap: 16px;
  align-items: center;
`;
export const BmiResultLeftContainer = styled.p`
  flex-direction: column;
  display: flex;
  justify-content: space-between;
  width: 200px;
  gap: 8px;
`;
export const FilledBmiResultTextContainer = styled.p`
  width: 200px;
`;
export const FilledBmiResultContainerHeader = styled.p`
  font-size: 16px;
  color: ${colors.white};
  line-height: 29%;
  letter-spacing: -5%;
  font-weight: 500;
`;
export const FilledBmiResultContainerText = styled.p`
  font-size: 14px;
  line-height: 150%;
  color: ${colors.white};
  letter-spacing: 0px;
  font-weight: 300;
`;

export const Result = styled.p`
  font-size: 64px;
  line-height: 110%;
  color: ${colors.white};
  letter-spacing: -5%;
  font-weight: 500;
`;
