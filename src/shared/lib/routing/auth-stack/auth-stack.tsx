import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SignInForm from "../../../../features/auth/sign-in/ui/sign-in-form";
import SignUpForm from "../../../../features/auth/sign-up/ui/sign-up-form";
import { AuthStackParamList } from "../../../../widgets/auth-form/ui/auth-form";
import { AppRoutes } from "../../../navigation/app-routes";

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={AppRoutes.SignIn}
    >
      <Stack.Screen name={AppRoutes.SignIn} component={SignInForm} />
      <Stack.Screen name={AppRoutes.SignUp} component={SignUpForm} />
    </Stack.Navigator>
  );
};
