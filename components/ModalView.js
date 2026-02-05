import {Modal, TouchableOpacity, TouchableWithoutFeedback, View} from "react-native";
import styled from "styled-components";
import THEME from "../theme/theme";
import {AntDesign} from "@expo/vector-icons";
import {AutocompleteDropdownContextProvider} from "react-native-autocomplete-dropdown";

const ModalView = ({ visible, setVisible, children }) => {
    return (
        <Modal animationType="fade" transparent={true} visible={visible}>
            <TouchableWithoutFeedback>
                <ModalContainer>
                    <AutocompleteDropdownContextProvider>
                        <Container>
                            <CloseView onPress={() => setVisible(false)}>
                                <AntDesign name="closecircle" size={24} color={THEME.forth} />
                            </CloseView>
                            {children}
                        </Container>
                    </AutocompleteDropdownContextProvider>
                </ModalContainer>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const ModalContainer = styled(View)`
    flex: 1;
    justify-content: center;
    align-items: center;
    background-color: rgba(0,0,0,0.8);
`;

const Container = styled(View)`
    width: 350px;
    height: 50%;
    border-radius: 20px;
    background-color: ${THEME.secondary};
    margin-top: 50%;
`;

const CloseView = styled(TouchableOpacity)`
    position: absolute;
    top: 10px;
    right: 10px;
`;

export default ModalView;
