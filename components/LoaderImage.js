import { ActivityIndicator, View, Image } from "react-native";
import THEME from "../theme/theme";
import styled from "styled-components";
import { useState } from "react";

const LoaderImage = ({ url, style, ...rest }) => {
    const [imageLoaded, setImageLoaded] = useState(false);

    return (
        <Container style={style}>
            <Image
                {...rest}
                resizeMode="contain"
                style={style}
                onLoadEnd={() => setImageLoaded(true)}
                onError={() => setImageLoaded(true)}
                source={{
                    uri: url,
                }}
            />
            {!imageLoaded && <Activity color={THEME.light} />}
        </Container>
    );
};

const Container = styled(View)`
  width: 100%;
`;

const Activity = styled(ActivityIndicator)`
  position: absolute;
  width: 100%;
  height: 100%;
`;

export default LoaderImage;
