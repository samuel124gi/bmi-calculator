import { Card, Heading, MainContainer, Text, TextContainer } from "./styles";

import Eating from "../../../assets/icons/icon-eating.svg";
import Excercise from "../../../assets/icons//icon-exercise.svg";
import Sleep from "../../../assets/icons/icon-sleep.svg";
const items = [
  {
    image: Eating,
    heading: "Healthy eating",
    text: "Healthy eating promotes weight control, disease prevention, better digestion, immunity, mental clarity, and mood.",
  },
  {
    image: Excercise,
    heading: "Regular exercise",
    text: "Exercise improves fitness, aids weight control, elevates mood, and reduces disease risk, fostering wellness and longevity.",
  },
  {
    image: Sleep,
    heading: "Adequate sleep",
    text: "Sleep enhances mental clarity, emotional stability, and physical wellness, promoting overall restoration and rejuvenation.",
  },
];

const CardsContainer = () => {
  return (
    <MainContainer>
      {items.map((item) => {
        return (
          <Card>
            <item.image />
            <TextContainer>
              <Heading>{item.heading}</Heading>
              <Text>{item.text}</Text>
            </TextContainer>
          </Card>
        );
      })}
    </MainContainer>
  );
};

export default CardsContainer;
