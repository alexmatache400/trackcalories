import React, { useState } from "react";
import { View, TouchableOpacity, ScrollView } from "react-native";
import styled from "styled-components/native";
import { MaterialIcons } from "@expo/vector-icons";
import THEME from "../theme/theme";
import Spacer from "./Spacer";
import InfoModal from "./InfoModal";

const DropdownInput = ({ label, value, onValueChange, options, icon, infotext, infotext2, infotext3, infotext4, }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (selectedValue) => {
        onValueChange(selectedValue);
        setIsOpen(false);
    };

    return (
        <Container>
            <RowContainer>
                <Label>
                    {label}
                </Label>
                {infotext && (
                    <InfoModal infoText={infotext} infoText2={infotext2} infoText3={infotext3} infoText4={infotext4} />
                )}
            </RowContainer>
            <Spacer size={5} />
            <InputContainer onPress={() => setIsOpen((prev) => !prev)}>
                <Icon>
                    <MaterialIcons name={icon || "arrow-drop-down"} size={24} color={THEME.third} />
                </Icon>
                <InputText>{value || "Selectează"}</InputText>
                <MaterialIcons
                    name={isOpen ? "keyboard-arrow-up" : "keyboard-arrow-down"}
                    size={24}
                    color={THEME.third}
                />
            </InputContainer>

            {isOpen && (
                <DropdownContainer>
                    <ScrollView>
                        {options.map((item) => (
                            <Option key={item.value} onPress={() => handleSelect(item.value)}>
                                <OptionText>{item.label}</OptionText>
                            </Option>
                        ))}
                    </ScrollView>
                </DropdownContainer>
            )}
        </Container>
    );
};

export default DropdownInput;

const Container = styled(View)`
    margin-bottom: 15px;
`;

const Label = styled.Text`
    font-size: 14px;
    color: ${THEME.text};
`;

const InputContainer = styled(TouchableOpacity)`
    flex-direction: row;
    align-items: center;
    background-color: ${THEME.forth};
    padding: 11px;
    justify-content: space-between;
    border-radius: ${THEME.borderRadius};
    border-color: ${THEME.forth};
    border-width: 2px;
`;

const Icon = styled(View)`
    margin-right: 10px;
`;

const InputText = styled.Text`
    flex: 1;
    font-size: 16px;
    color: ${THEME.text};
`;

const DropdownContainer = styled(View)`
    background-color: ${THEME.primary};
    border: 2px solid ${THEME.third};
    border-radius: 8px;
    margin-top: 8px;
    padding: 8px 0;
    max-height: 200px;
`;

const Option = styled(TouchableOpacity)`
    padding: 12px;
    border-bottom-width: 1px;
    border-bottom-color: ${THEME.lightGrey};
`;

const OptionText = styled.Text`
    font-size: 16px;
    color: ${THEME.text};
`;

const RowContainer = styled(View)`
    flex-direction: row;
    align-items: center;
`;
