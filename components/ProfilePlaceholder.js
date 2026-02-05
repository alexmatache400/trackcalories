import styled from "styled-components";
import { Image, View } from "react-native";

const ProfilePlaceholder = ({ size, source }) => {
    return (
        <Container size={size}>
            <ProfilePlaceholderStyled
                resizeMode={"contain"}
                size={size - 5}
                source={source}
            />
        </Container>
    );
};

const ProfilePlaceholderStyled = styled(Image)`
  width: ${({ size }) => size}px;
  height: ${({ size }) => size}px;
    border-radius: ${({ size }) => size / 2}px;
`;

const Container = styled(View)`
  width: ${({ size }) => size}px;
  height: ${({ size }) => size}px;
  border-radius: ${({ size }) => size / 2}px;
  padding: 5px;
`;

export default ProfilePlaceholder;
