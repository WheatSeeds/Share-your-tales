import { NavigationContainer } from "@react-navigation/native";

import Button from "../../ui/buttons/button/ui/button";
import { AuthProvider, useAuth } from "../auth/auth-context";
import { AuthStack } from "./auth-stack/auth-stack";

const Navigator = () => {
  const { isAuth, logout } = useAuth();

  return (
    <NavigationContainer>
      {isAuth ? (
        <Button text="logout" size="small" variant="primary" onPress={logout} />
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
};

export const AppNavigator = () => (
  <AuthProvider>
    <Navigator />
  </AuthProvider>
);
