import styled from "styled-components";
import {Image, TouchableOpacity, View} from "react-native";
import THEME from "../theme/theme";
import {AntDesign, MaterialIcons} from "@expo/vector-icons";
import Spacer from "./Spacer";
import Text from "./Text";

const PeofileRow = ({icon, text, onPress, isLogout, color = THEME.text}) => {
    return (
        <Row style={THEME.shadow} onPress={onPress}>
            <TextContainer>
                <MaterialIcons
                    name={icon}
                    size={30}
                    color={isLogout ? "red" : THEME.third}
                />
                <Spacer size={10} />
                <Text
                    color= {isLogout ? "red" : !!color ? color : THEME.text}
                >
                    {text}
                </Text>
            </TextContainer>
            {!isLogout && (
                <MaterialIcons name="arrow-forward-ios" size={20} color={THEME.third} />
            )}
        </Row>
    );
};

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

export default PeofileRow