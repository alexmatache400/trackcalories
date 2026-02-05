import styled from "styled-components";
import { Linking, TouchableOpacity, View } from "react-native";
import THEME from "../theme/theme";
import Text from "./Text";
import Badge from "./Bedge";

const Tab = ({
  selected,
  setSelected,
  tab1,
  tab2,
  tab3,
  badgeTab1,
  badgeTab2,
}) => {
  return (
    <StyledTabs style={THEME.shadow}>
      <Button onPress={() => setSelected(0)} isSelected={selected === 0}>
        <Text
          color={selected === 0 ? THEME.light : THEME.darkGrey}
        >
          {tab1}
        </Text>
      </Button>
      <Button onPress={() => setSelected(1)} isSelected={selected === 1}>
        <Text
          color={selected === 1 ? THEME.light : THEME.darkGrey}
        >
          {tab2}
        </Text>
        {!!badgeTab2 && <Badge number={badgeTab2} />}
      </Button>
      {tab3 && (
        <Button onPress={() => setSelected(2)} isSelected={selected === 2}>
          <Text
            color={selected === 2 ? THEME.light : THEME.darkGrey}
          >
            {tab3}
          </Text>
        </Button>
      )}
    </StyledTabs>
  );
};

const StyledTabs = styled(View)`
  width: 100%;
  height: 50px;
  border-radius: ${THEME.borderRadius};
  border-width: 1px;
  border-color: ${THEME.background};
  background-color: ${THEME.background};
  justify-content: space-between;
  flex-direction: row;
  align-items: center;
`;

const Button = styled(TouchableOpacity)`
  flex-direction: row;
  gap: 5px;
  border-color: ${({ isSelected }) =>
    isSelected ? THEME.secondary : THEME.background};
  background-color: ${({ isSelected }) =>
    isSelected ? THEME.dark : THEME.background};
  border-width: 1px;
  justify-content: center;
  border-radius: ${THEME.borderRadius};
  align-items: center;
  flex: 1;
  height: 100%;
`;

export default Tab;
