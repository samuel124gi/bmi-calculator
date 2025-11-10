import {
  Card,
  CardHeading,
  FirstContiner,
  FlexContainer,
  Heading,
  MainContainer,
  SecondContiner,
  Text,
  TextContainer,
  ThirdContiner,
} from "./styles";

import Gender from "../../../assets/icons/icon-gender.svg";
import Line from "../../../assets/icons/pattern-curved-line-right.svg";
import Age from "../../../assets/icons/icon-age.svg";
import Muscle from "../../../assets/icons/icon-muscle.svg";
import Pregnancy from "../../../assets/icons/icon-pregnancy.svg";
import Race from "../../../assets/icons/icon-race.svg";
const LastContainer = () => {
  return (
    <MainContainer>
      <FirstContiner>
        <TextContainer>
          <Heading>Limitations of BMI</Heading>
          <Text>
            Although BMI is often a practical indicator of healthy weight, it is
            not <br /> suited for every person. Specific groups should carefully
            consider their <br /> BMI outcomes, and in certain cases, the
            measurement may not be <br /> beneficial to use.
          </Text>
        </TextContainer>
        <Card>
          <FlexContainer>
            <Gender />
            <CardHeading>Gender</CardHeading>
          </FlexContainer>
          <Text>
            The development and body fat composition of girls and boys vary with
            age. Consequently, a child's age and gender are considered when
            evaluating their BMI.
          </Text>
        </Card>
      </FirstContiner>
      <SecondContiner>
        <Line />
        <Card>
          <FlexContainer>
            <Age />
            <CardHeading>Age</CardHeading>
          </FlexContainer>
          <Text>
            In aging individuals, increased body fat and muscle loss may cause
            BMI to underestimate body fat content.
          </Text>
        </Card>
        <Card>
          <FlexContainer>
            <Muscle />
            <CardHeading>Muscle</CardHeading>
          </FlexContainer>
          <Text>
            BMI may misclassify muscular individuals as overweight or obese, as
            it doesn't differentiate muscle from fat
          </Text>
        </Card>
      </SecondContiner>
      <ThirdContiner>
        <Card>
          <FlexContainer>
            <Pregnancy />
            <CardHeading>Pregnancy</CardHeading>
          </FlexContainer>
          <Text>
            Expectant mothers experience weight gain due to their growing baby.
            Maintaining a healthy pre-pregnancy BMI is advisable to minimise
            health risks for both mother and child.
          </Text>
        </Card>
        <Card>
          <FlexContainer>
            <Race />
            <CardHeading>Race</CardHeading>
          </FlexContainer>
          <Text>
            Certain health concerns may affect individuals of some Black and
            Asian origins at lower BMIs than others. To learn more, it is
            advised to discuss this with your GP or practice nurse.
          </Text>
        </Card>
      </ThirdContiner>
    </MainContainer>
  );
};

export default LastContainer;
