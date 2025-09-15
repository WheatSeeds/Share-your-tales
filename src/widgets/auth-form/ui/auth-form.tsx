import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import type { ReactNode } from "react";
import React from "react";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "../../../shared/hooks/use-theme/use-theme";
import { AppRoutes } from "../../../shared/navigation/app-routes";
import Button from "../../../shared/ui/buttons/button/ui/button";
import TextButton from "../../../shared/ui/buttons/text-button/ui/text-button";
import KeyboardWrapper from "../../keyboard-wrapper/ui/keyboard-wrapper";
import { getStyles } from "./styles/get-styles";

type FormProps = {
  title: string;
  children: ReactNode;
  onSubmit: () => void;
  isLoading?: boolean;
  isValid?: boolean;
};

export type AuthStackParamList = {
  [AppRoutes.SignIn]: undefined;
  [AppRoutes.SignUp]: undefined;
};

const AuthForm = ({
  title,
  children,
  onSubmit,
  isValid = false,
  isLoading,
}: FormProps) => {
  type AuthRoute = RouteProp<AuthStackParamList>;
  type AuthNavigation = StackNavigationProp<AuthStackParamList>;

  const navigation = useNavigation<AuthNavigation>();
  const route = useRoute<AuthRoute>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const {
    root,
    header,
    titleStyles,
    text,
    textLink,
    subtitle,
    fields,
    buttons,
  } = getStyles({
    theme,
    style: { marginBottom: insets.bottom },
  });

  const isSignUp = route.name === AppRoutes.SignUp;
  return (
    <View style={root}>
      <KeyboardWrapper>
        <View style={header}>
          <Text style={titleStyles}>{title}</Text>
          <Text style={subtitle}>You will be able to fully communicate</Text>
        </View>
        <View style={fields}>{children}</View>
      </KeyboardWrapper>
      <View style={buttons}>
        <View style={textLink}>
          <Text style={text}>
            {isSignUp ? "Already have an account? " : "No account?"}
          </Text>
          <TextButton
            onPress={() =>
              navigation.navigate(
                isSignUp ? AppRoutes.SignIn : AppRoutes.SignUp,
              )
            }
            text={isSignUp ? "Log in" : "Register"}
          />
        </View>
        <Button
          size="large"
          variant="primary"
          text="Continue"
          onPress={onSubmit}
          isLoading={isLoading}
          disabled={!isValid}
        />
      </View>
    </View>
  );
};

export default AuthForm;
