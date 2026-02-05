import styled from "styled-components";
import {Image, TouchableOpacity, View,Text} from "react-native";
import THEME from "../theme/theme";
import {MaterialIcons} from "@expo/vector-icons";
import Spacer from "./Spacer";

const HomeClothesRow = ({image, text, onPress}) => {
    return (
        <Row style={THEME.shadow} onPress={onPress}>
            <TextContainer>
                <BorderImage>
                    <PhotoImageStyled
                        resizeMode="cover"
                        source={image}
                    />
                </BorderImage>
                <Spacer size={10} />
                <Text>
                    {text}
                </Text>
            </TextContainer>
            <MaterialIcons name="arrow-forward-ios" size={20} color={THEME.third} />
        </Row>
    );
};

const BorderImage = styled(View)`
  width: 50px;
  height: 50px;
  border-radius: 30px;
  //margin: 20px;
  border-width: 2px;
  border-color: ${THEME.third};
  padding: 10px;
  overflow: hidden;
  justify-content: center;
  align-items: center;
`;

const PhotoImageStyled = styled(Image)`
    width: 40px;
    height: 40px;
    border-radius: ${40 / 2}px;
`

const Row = styled(TouchableOpacity)`
  height: 60px;
  background-color: ${THEME.secondary};
  border-radius: ${THEME.borderRadius};
  width: 90%;
  margin-vertical: 5px;
  padding-horizontal: 10px;
  align-items: center;
  flex-direction: row;
  justify-content: space-between;
`;

const TextContainer = styled(View)`
  flex-direction: row;
  align-items: center;
`;

export default HomeClothesRow