import { TextInput, View} from "react-native";
import styled from "styled-components";
import THEME from "../theme/theme";
import Text from "./Text";
import Spacer from "./Spacer";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import InfoModal from "./InfoModal";

const InputForScale = ({ isProtected, label, icon, height, isReadonly, infotext, infotext2, infotext3, infotext4, ...rest }) => {
    return (
        <>
            {label && (
                <>
                    <RowContainer>
                        <Text color={THEME.text2}>
                            {label}
                        </Text>
                        {infotext && (
                            <InfoModal infoText={infotext} infoText2={infotext2} infoText3={infotext3} infoText4={infotext4} />
                        )}
                    </RowContainer>
                </>
            )}
            <View>
                <Spacer size={5} />
                <StyledInput
                    {...rest}
                    height={height}
                    hasIcon={!!icon}
                    secureTextEntry={isProtected}
                    placeholderTextColor={THEME.text2}
                    autoCorrect={false}
                    editable={!isReadonly}
                />
                {icon && (
                    <Icon>
                        <MaterialCommunityIcons name={icon} size={25} color={THEME.third} />
                    </Icon>
                )}
            </View>
        </>
    );
};

const StyledInput = styled(TextInput)`
    height: ${({ height }) => (height ? height : 50)}px;
    border-color: ${THEME.forth};
    border-width: 2px;
    border-radius: ${THEME.borderRadius};
    background-color: ${THEME.primary};
    padding-left: ${({ hasIcon }) => (hasIcon ? 40 : 10)}px;
    padding-right: 10px;
    color: ${THEME.text2};
`;

const Icon = styled(View)`
    justify-content: center;
    align-content: center;
    height: 60px;
    position: absolute;
    left: 10px;
`;

const RowContainer = styled(View)`
    flex-direction: row;
    align-items: center;
`;


export default InputForScale;
