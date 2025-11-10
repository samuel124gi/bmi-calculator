import {
  BackgroundContainer,
  BmiResultContainerHeader,
  BmiResultContainerText,
  BmiResultLeftContainer,
  BottomContainer,
  Container,
  EmptyBmiResultContainer,
  FilledBmiResultContainer,
  FilledBmiResultContainerHeader,
  FilledBmiResultContainerText,
  FilledBmiResultTextContainer,
  FlexContainer,
  FormContainer,
  FormHeading,
  Heading,
  ImperialInputsContainer,
  InnerContainer,
  Input,
  InputContainer,
  InputsContainer,
  InputSideText,
  Label,
  MainContainer,
  Radio,
  RadioContainer,
  RadiosContainer,
  Result,
  Text,
  TextContainer,
} from "./styles";
import Logo from "../../../assets/icons/logo.svg";
import { useState } from "react";
const Hero = () => {
  const [metric, setMetric] = useState(true);
  const [imperial, setImperial] = useState(false);
  const [empty, setEmpty] = useState(true);
  const [filled, setFilled] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [height, setHeight] = useState<string | any>();
  const [weight, setWeight] = useState<string | any>();
  const [secondFilled, setSecondFilled] = useState(false);
  const [secondResult, setSecondResult] = useState<string | null>(null);
  const [secondHeight, setSecondHeight] = useState<string | any>();
  const [firstHeight, setFirstHeight] = useState<string | any>();
  const [secondWeight, setSecondWeight] = useState<string | any>();
  const [firstWeight, setFirstWeight] = useState<string | any>();
  function handleMetric() {
    setImperial(false);
    setMetric(true);
    setFilled(true);
    setSecondFilled(false);
  }
  function handleImperial() {
    setImperial(true);
    setMetric(false);
    setEmpty(false);
    setFilled(false);
    setSecondFilled(true);
  }
  function handleFilled() {
    const heightCalculation = height / 100;
    setEmpty(false);
    setFilled(true);
    setResult((weight / (heightCalculation * heightCalculation)).toFixed(1));
  }

  const handleSecondFilled = () => {
    const heightCalculation = Number(firstHeight) * 12 + Number(secondHeight);
    const weightCalculation = Number(firstWeight) * 14 + Number(secondWeight);

    setEmpty(false);
    setSecondFilled(true);
    setSecondResult(
      (
        (703 * weightCalculation) /
        (heightCalculation * heightCalculation)
      ).toFixed(1)
    );
  };

  return (
    <MainContainer>
      <BackgroundContainer />
      <Container>
        <InnerContainer>
          <Logo />
          <BottomContainer>
            <TextContainer>
              <Heading>
                Body Mass <br /> Index Calculator
              </Heading>
              <Text>
                Better understand your weight in relation to your height using
                <br />
                our body mass index (BM) calculator. While BMI is not the sole
                <br />
                determinant of a healthy weight, it offers a valuable starting
                <br />
                point to evaluate your overall health and well-being.
              </Text>
            </TextContainer>
            <FormContainer>
              <FormHeading>Enter your details below</FormHeading>
              <RadiosContainer>
                <RadioContainer>
                  <Radio type="radio" name="radio" onClick={handleMetric} />
                  Metric
                </RadioContainer>
                <RadioContainer>
                  <Radio type="radio" name="radio" onClick={handleImperial} />
                  Imperial
                </RadioContainer>
              </RadiosContainer>
              {metric && (
                <InputsContainer
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleFilled();
                  }}
                >
                  <Label>
                    Height
                    <InputContainer>
                      <Input
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                      />
                      <InputSideText>cm</InputSideText>
                    </InputContainer>
                  </Label>
                  <Label>
                    Weight
                    <InputContainer>
                      <Input
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleFilled();
                          }
                        }}
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                      />
                      <InputSideText>kg</InputSideText>
                    </InputContainer>
                  </Label>
                </InputsContainer>
              )}
              {imperial && (
                <ImperialInputsContainer>
                  <Label>
                    Height
                    <FlexContainer>
                      <InputContainer>
                        <Input
                          value={firstHeight}
                          onChange={(e) => setFirstHeight(e.target.value)}
                        />
                        <InputSideText>ft</InputSideText>
                      </InputContainer>
                      <InputContainer>
                        <Input
                          value={secondHeight}
                          onChange={(e) => setSecondHeight(e.target.value)}
                        />
                        <InputSideText>in</InputSideText>
                      </InputContainer>
                    </FlexContainer>
                  </Label>
                  <Label>
                    weight
                    <FlexContainer>
                      <InputContainer>
                        <Input
                          value={firstWeight}
                          onChange={(e) => setFirstWeight(e.target.value)}
                        />
                        <InputSideText>st</InputSideText>
                      </InputContainer>
                      <InputContainer>
                        <Input
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleSecondFilled();
                            }
                          }}
                          value={secondWeight}
                          onChange={(e) => setSecondWeight(e.target.value)}
                        />
                        <InputSideText>ibs</InputSideText>
                      </InputContainer>
                    </FlexContainer>
                  </Label>
                </ImperialInputsContainer>
              )}
              {empty && (
                <EmptyBmiResultContainer>
                  <BmiResultContainerHeader>Welcome!</BmiResultContainerHeader>
                  <BmiResultContainerText>
                    Enter your height and weight and you’ll see your BMI result
                    here
                  </BmiResultContainerText>
                </EmptyBmiResultContainer>
              )}
              {filled && (
                <FilledBmiResultContainer>
                  <BmiResultLeftContainer>
                    <FilledBmiResultContainerHeader>
                      Your Bmi is ...
                    </FilledBmiResultContainerHeader>
                    <Result>{result}</Result>
                  </BmiResultLeftContainer>
                  <FilledBmiResultTextContainer>
                    <FilledBmiResultContainerText>
                      Your BMI suggests you’re a healthy weight. Your ideal
                      weight is between 63.3kgs - 85.2kgs.
                    </FilledBmiResultContainerText>
                  </FilledBmiResultTextContainer>
                </FilledBmiResultContainer>
              )}
              {secondFilled && (
                <FilledBmiResultContainer>
                  <BmiResultLeftContainer>
                    <FilledBmiResultContainerHeader>
                      Your Bmi is ...
                    </FilledBmiResultContainerHeader>
                    <Result>{secondResult}</Result>
                  </BmiResultLeftContainer>
                  <FilledBmiResultTextContainer>
                    <FilledBmiResultContainerText>
                      Your BMI suggests you’re a healthy weight. Your ideal
                      weight is between 63.3kgs - 85.2kgs.
                    </FilledBmiResultContainerText>
                  </FilledBmiResultTextContainer>
                </FilledBmiResultContainer>
              )}
            </FormContainer>
          </BottomContainer>
        </InnerContainer>
      </Container>
    </MainContainer>
  );
};

export default Hero;
