import styled from "styled-components";
import {KeyboardAvoidingView, TouchableOpacity, View} from "react-native";
import THEME from "../../../theme/theme";
import Spacer from "../../../components/Spacer";
import Input from "../../../components/Input";
import Button from "../../../components/Button";
import Text from "../../../components/Text";
import {useNavigation} from "@react-navigation/native";
import {useState} from "react";


const CreateAccountScreen = () => {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        username: '',
        nume: '',
        prenume: '',
        email: '',
        password: '',
        sex: ''
    });

    const handleCreateAccount = () => {
        // Just show the form data in console and go back - no actual account creation
        console.log('Demo account data:', formData);
        navigation.goBack();
    };

    const updateFormData = (key, value) => {
        setFormData(prev => ({...prev, [key]: value}));
    };

    return(
        <Container>
            <TextContainer>
                <KeyboardAvoidingView>
                    <Spacer size={20}/>

                    <Input
                        icon={"accessibility-new"}
                        label={"Username"}
                        placeholder={"username"}
                        onChangeText={(value) => updateFormData('username', value)}
                        value={formData.username}
                    />
                    <Spacer size={10}/>

                    <Input
                        icon={"badge"}
                        label={"Nume"}
                        placeholder={"nume"}
                        autoCapitalize="none"
                        onChangeText={(value) => updateFormData('nume', value)}
                        value={formData.nume}
                    />
                    <Spacer size={10}/>

                    <Input
                        icon={"badge"}
                        label={"Prenume"}
                        placeholder={"prenume"}
                        autoCapitalize="none"
                        onChangeText={(value) => updateFormData('prenume', value)}
                        value={formData.prenume}
                    />
                    <Spacer size={10}/>

                    <Input
                        icon={"email"}
                        label={"Adresa de email"}
                        placeholder={"email"}
                        autoCapitalize="none"
                        onChangeText={(value) => updateFormData('email', value)}
                        value={formData.email}
                    />
                    <Spacer size={10}/>

                    <Input
                        icon={"password"}
                        label={"Parola"}
                        placeholder={"Parola"}
                        isProtected={true}
                        onChangeText={(value) => updateFormData('password', value)}
                        value={formData.password}
                    />
                    <Spacer size={20}/>

                    <Text>Gender</Text>
                    <Spacer size={10} />
                    <GenderContainer>
                        <GenderOption 
                            selected={formData.sex === "M"} 
                            onPress={() => updateFormData('sex', "M")}
                        >
                            <GenderText selected={formData.sex === "M"}>Barbat</GenderText>
                        </GenderOption>
                        <Spacer size={10} />
                        <GenderOption 
                            selected={formData.sex === "F"} 
                            onPress={() => updateFormData('sex', "F")}
                        >
                            <GenderText selected={formData.sex === "F"}>Femeie</GenderText>
                        </GenderOption>
                    </GenderContainer>
                    <Spacer size={20} />

                    <Button
                        title={"Creaza-ti cont (demo)"}
                        onPress={handleCreateAccount}
                    />

                </KeyboardAvoidingView>
            </TextContainer>
        </Container>
    );
};

const Container = styled(View)`
    flex: 1;
    background-color: ${THEME.primary};
    align-items: center;
    
`;

const TextContainer = styled(View)`
    width: 90%;
`;

const GenderContainer = styled(View)`
    flex-direction: row;
    justify-content: space-between;
`;

const GenderOption = styled(TouchableOpacity)`
    flex: 1;
    padding: 15px;
    align-items: center;
    border-width: 1px;
    border-color: ${({ selected }) => (selected ? THEME.secondary : THEME.dark)};
    background-color: ${({ selected }) => (selected ? THEME.secondary : THEME.primary)};
    border-radius: 5px;
`;

const GenderText = styled(Text)`
    font-size: 16px;
    color: ${({ selected }) => (selected ? THEME.light : THEME.text)};
`;

export default CreateAccountScreen