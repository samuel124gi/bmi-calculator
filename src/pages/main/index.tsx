import CardsContainer from "./CardsContainer";
import FirstContainer from "./FirstContainer";
import Hero from "./Hero";
import LastContainer from "./LastContainer";
import { MainContainer } from "./styles";

const Main = () => {
  return (
    <MainContainer>
      <Hero />
      <FirstContainer />
      <CardsContainer />
      <LastContainer />
    </MainContainer>
  );
};

export default Main;
