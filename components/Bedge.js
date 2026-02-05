import Text from "./Text";
import THEME from "../theme/theme";
import styled from "styled-components";
import { View } from "react-native";

const Badge = ({ number }) => {
  return (
    <Container>
      <Text t>{number}</Text>
    </Container>
  );
};

const Container = styled(View)`
  background-color: red;
  width: 20px;
  aspect-ratio: 1;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
`;

export default Badge;
