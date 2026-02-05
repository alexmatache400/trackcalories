import LottieView from "lottie-react-native";
import styled from "styled-components";
import { View, Text } from "react-native";
import { useEffect, useRef } from "react";

const Empty = ({ text, animation, width, height }) => {
    const anim = useRef(null);

    const animations = {
        empty: require("../assets/loading.json"),
        clothes: require("../assets/clothes.json"),
    };

    useEffect(() => {
        setTimeout(() => {
            anim.current?.play();
        }, 0);
    }, []);

    return (
        <Container>
            <ContainerAnimation>
                <LottieView
                    ref={anim}
                    autoPlay
                    loop
                    style={{
                        width: width,
                        height: height,
                    }}
                    source={animations[animation]}
                />
            </ContainerAnimation>

            <TextContainer>
                <Text textAlign={"center"} style={{fontSize: 18}}>
                    {text}
                </Text>
            </TextContainer>

        </Container>
    );
};

const Container = styled(View)`
    //background-color: aqua;
  justify-content: center;
  align-items: center;
    //bottom: 0px;
`;

const ContainerAnimation = styled(View)`
    //bottom: 40px;
`;

const TextContainer = styled(View)`
    bottom: 100px;
`

export default Empty;
