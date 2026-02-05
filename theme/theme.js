import { Dimensions } from "react-native";

const THEME = {
    // colors
    primary: "#FFF7F1",
    secondary: "#E5E3D4",
    third: "#6A669D",
    forth: "#A2CA71",
    grey: "#949494",
    lightGrey: "#DEDEDE",
    darkGrey: "#7C7C7C",
    background: "#E5E3D4",
    dark: "#000000",
    light: "#fff",
    transparent: "transparent",
    text: "black",
    text2: "black",
    textSecondary: "#666666",
    red: "red",

    borderRadius: "12px",

    medium: "#CCCCCC", // Adaugă această proprietate

    shadow: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.12,
        shadowRadius: 1.22,
        elevation: 3,
    },
};


export default THEME;
const DeviceScreen = Dimensions.get("window");
export { DeviceScreen };