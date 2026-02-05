import { createStackNavigator } from "@react-navigation/stack";
import ProfileScreen from "../src/screens/profile/ProfileScreen"; // Importăm ecranul Home

const Stack = createStackNavigator();

// Stack-ul Home
const ProfileStack = () => (
    <Stack.Navigator>
        <Stack.Screen
            name="ProfileScreen"
            component={ProfileScreen}
            options={{ headerShown: false }} // Dezactivăm header-ul
        />
        {/* Alte ecrane pot fi adăugate aici */}
    </Stack.Navigator>
);

export default ProfileStack;
