import React, { useState } from 'react';
import { Modal, TouchableOpacity, Text, View} from 'react-native';
import styled from 'styled-components';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import THEME from "../theme/theme";

const InfoModal = ({ infoText, infoText2, infoText3, infoText4 }) => {
    const [isModalVisible, setIsModalVisible] = useState(false);

    const toggleModal = () => {
        setIsModalVisible(!isModalVisible);
    };

    return (
        <>
            <IconContainer onPress={toggleModal}>
                <Icon name="help-circle-outline" size={15} color="#000" />
            </IconContainer>

            <Modal
                transparent={true}
                animationType="fade"
                visible={isModalVisible}
                onRequestClose={toggleModal}
            >
                <ModalOverlay>
                    <ModalContent>
                        {infoText && <InfoText>{infoText}</InfoText>}
                        {infoText2 && <InfoSubText>{infoText2}</InfoSubText>}
                        {infoText3 && <InfoSubText>{infoText3}</InfoSubText>}
                        {infoText4 && <InfoSubText>{infoText4}</InfoSubText>}
                        <CloseButton onPress={toggleModal}>
                            <CloseButtonText>Închide</CloseButtonText>
                        </CloseButton>
                    </ModalContent>
                </ModalOverlay>
            </Modal>
        </>
    );
};

/* Styled components */
const IconContainer = styled(TouchableOpacity)`
    margin-left: 5px;
`;

const ModalOverlay = styled(View)`
    flex: 1;
    background-color: rgba(0, 0, 0, 0.5);
    justify-content: center;
    align-items: center;
`;

const ModalContent = styled(View)`
    background-color: ${THEME.background};
    padding: 20px;
    border-radius: 10px;
    width: 80%;
    align-items: center;
`;

const InfoText = styled(Text)`
    font-size: 16px;
    text-align: center;
    margin-bottom: 20px;
`;

const InfoSubText = styled(Text)`
    font-size: 14px;
    text-align: center;
    margin-bottom: 10px;
`;

const CloseButton = styled(TouchableOpacity)`
    background-color: ${THEME.forth};
    padding: 8px;
    width: 40%;
    border-radius: 12px;
    align-items: center;
`;

const CloseButtonText = styled(Text)`
    color: black;
    font-size: 16px;
    text-align: center;
`;

export default InfoModal;
