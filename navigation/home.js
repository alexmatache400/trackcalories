import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../src/screens/home/HomeScreen";
import DailyFoodDiaryScreen from "../src/screens/home/DailyFoodDiaryScreen";
import {NAVIGATION_THEME} from "../theme/utils";

const Stack = createStackNavigator();

// Stack-ul Home
const HomeStack = () => (
    <Stack.Navigator
        initialRouteName={"HomeScreen"}
        screenOptions={NAVIGATION_THEME}
    >
        {/*<Stack.Screen*/}
        {/*    name="HomeScreen"*/}
        {/*    component={HomeScreen}*/}
        {/*    options={{ headerShown: false }}*/}
        {/*/>*/}
        <Stack.Screen
            name="DailyFoodDiaryScreen"
            component={DailyFoodDiaryScreen}
            options={{
                title: "Genereaza mese",
            }}
        />
        {/* Alte ecrane pot fi adăugate aici */}
    </Stack.Navigator>
);

export default HomeStack;
