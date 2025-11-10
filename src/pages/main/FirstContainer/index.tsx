import {
  Heading,
  Image,
  ImageContainer,
  LineContainer,
  MainContainer,
  Text,
  TextContainer,
} from "./styles";

import Line from "../../../assets/icons/pattern-curved-line-left.svg";
import image from "../../../assets/images/image-man-eating.webp";
const FirstContainer = () => {
  return (
    <MainContainer>
      <ImageContainer>
        <Image src={image} />
      </ImageContainer>
      <TextContainer>
        <LineContainer>
          <Line />
        </LineContainer>
        <Heading>
          What your BMI result <br /> means
        </Heading>
        <Text>
          A BMI range of 18.5 to 24.9 is considered a 'healthy weight.' <br />
          Maintaining a healthy weight may lower your chances of <br />{" "}
          experiencing health issues later on, such as obesity and type <br /> 2
          diabetes. Aim for a nutritious diet with reduced fat and <br /> sugar
          content, incorporating ample fruits and vegetables. <br />{" "}
          Additionally, strive for regular physical activity, ideally about{" "}
          <br />
          30 minutes daily for five days a week.
        </Text>
      </TextContainer>
    </MainContainer>
  );
};

export default FirstContainer;
