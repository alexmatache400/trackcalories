import React from "react";
import THEME from "./theme";
import {Text} from "react-native";

const NAVIGATION_THEME = {
    headerBackTitle: " ",
    headerTitle: (props) => <Text style={{ fontWeight: 'bold', fontSize: 17 }}>{props.children}</Text>,
    headerShadowVisible: false,
    headerTitleAlign: "center",
    headerStyle: {
        backgroundColor: THEME.primary,
    },
    headerTintColor: THEME.text,
};


export { NAVIGATION_THEME };