import { SafeAreaView, ScrollView, View } from "react-native";
import styled from "styled-components";
import THEME from "../../../theme/theme";
import Spacer from "../../../components/Spacer";
import Button from "../../../components/Button";
import Text from "../../../components/Text";
import { useNavigation } from "@react-navigation/native";
const LoginScreen = () => {
    const navigation = useNavigation();

    const handleStartCalculator = () => {
        // Navigate to main app with tabs
        navigation.navigate("Main");
    };

    return(
        <Container>
            <ScrollView automaticallyAdjustKeyboardInsets={true}>
                <ButtonsContainer>
                    <WelcomeSection>
                        <Text style={{ fontSize: 28, color: THEME.text, textAlign: 'center', fontWeight: 'bold' }}>
                            Calculatorul de Calorii
                        </Text>
                        <Spacer size={10} />
                        <Text style={{ fontSize: 16, color: THEME.textSecondary, textAlign: 'center' }}>
                            Calculează-ți necesarul de calorii și macronutrienți
                        </Text>
                    </WelcomeSection>

                    <Spacer size={40} />
                    
                    <Button
                        onPress={handleStartCalculator}
                        title={"Începe calculul"}
                    />
                    
                    <Spacer size={15} />
                    
                    <Button
                        onPress={() => navigation.navigate("CreateAccountScreen")}
                        outlined={true}
                        title={"Info despre aplicație"}
                    />
                </ButtonsContainer>
            </ScrollView>
        </Container>
    );
};

const Container = styled(SafeAreaView)`
    flex: 1;
    justify-content: center;
    background-color: ${THEME.background};
`;

const ButtonsContainer = styled(View)`
    padding: 20px;
    justify-content: center;
`;

const WelcomeSection = styled(View)`
    align-items: center;
    margin-bottom: 20px;
`;

export default LoginScreen