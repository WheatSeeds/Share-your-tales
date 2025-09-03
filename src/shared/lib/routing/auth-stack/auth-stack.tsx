import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SignInForm from "../../../../features/auth/sign-in/ui/sign-in-form";
import SignUpForm from "../../../../features/auth/sign-up/ui/sign-up-form";

const Stack = createNativeStackNavigator();

export const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Sign-in"
    >
      <Stack.Screen name="Sign-in" component={SignInForm} />
      <Stack.Screen name="Sign-up" component={SignUpForm} />
    </Stack.Navigator>
  );
};
