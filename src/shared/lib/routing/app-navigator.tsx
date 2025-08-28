import { NavigationContainer } from "@react-navigation/native";

import { linking } from "../../../app/linking";
import { AuthProvider, useAuth } from "../auth/auth-context";
import { AuthStack } from "./auth-stack/auth-stack";
import MainStack from "./main-stack/main-stack";

const Navigator = () => {
  const { isAuth } = useAuth();

  return (
    <NavigationContainer linking={linking}>
      {isAuth ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export const AppNavigator = () => (
  <AuthProvider>
    <Navigator />
  </AuthProvider>
);
