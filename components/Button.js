import {ActivityIndicator, SafeAreaView, TouchableOpacity} from "react-native";
import styled from "styled-components";
import THEME from "../theme/theme";
import Text from "./Text";

const Button = ({ title, onPress, outlined, loading, disabled, deleted }) => {
    return (
        <ButtonContainer
            outlined={outlined}
            deleted = {deleted}
            onPress={onPress}
            disabled={loading || disabled}
        >
            {loading ? (
                <ActivityIndicator color={THEME.light} />
            ) : (
                <ContainerTextButton>
                    <Text color={outlined ? THEME.text : THEME.dark} style={{ textAlign: 'center' }}>
                        {title}
                    </Text>
                </ContainerTextButton>
            )}
        </ButtonContainer>
    );
};

const ButtonContainer = styled(TouchableOpacity)`
  background-color: ${({ outlined, disabled, deleted }) =>
    disabled ? THEME.darkGrey : outlined ? THEME.transparent : deleted ? THEME.red : THEME.forth};
  align-items: center;
  justify-content: center;
  border-radius: ${THEME.borderRadius};
  border-color: ${({ outlined }) =>
    outlined ? THEME.text : THEME.transparent};
  border-width: 1px;
  height: 50px;
  width: 100%;
`;

const ContainerTextButton = styled(SafeAreaView)`
  font-family: "Arial" ;
  font-weight: 700;
  font-size: 16px;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 100%;
`;

export default Button;
