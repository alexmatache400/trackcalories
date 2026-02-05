import {SafeAreaView, Text} from "react-native";
import styled from "styled-components";
import THEME from "../theme/theme";

const CustomText = ({
                        children,
                        color = THEME.text,
                        textAlign = "left",
                    }) => {
    return (
        <Container>
            <StyledText color={color} textAlign={textAlign}>
                {children}
            </StyledText>
        </Container>
    );
};

const Container = styled(SafeAreaView)`
  font-family: "Arial" ;
    font-weight: 400;
    font-size: 14px;
`;

const StyledText = styled(Text)`
  color: ${({ color }) => color};
  text-align: ${({ textAlign }) => textAlign};
`;

export default CustomText;
