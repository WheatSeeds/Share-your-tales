import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import type { ReactNode } from "react";
import React from "react";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Button from "../../../shared/ui/buttons/button/ui/button";
import TextButton from "../../../shared/ui/buttons/text-button/ui/text-button";
import KeyboardWrapper from "../../keyboard-wrapper/ui/keyboard-wrapper";
import { styles } from "./styles/styles";

type FormProps = {
  title: string;
  children: ReactNode;
  onSubmit: () => void;
  isLoading?: boolean;
  isValid?: boolean;
};

export type AuthStackParamList = {
  "Sign-in": undefined;
  "Sign-up": undefined;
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

  const isSignUp = route.name === "Sign-up";
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <KeyboardWrapper>
        <View style={[styles.header]}>
          <Text style={[styles.title]}>{title}</Text>
          <Text style={[styles.subtitle]}>
            You will be able to fully communicate
          </Text>
        </View>
        <View style={styles.fields}>{children}</View>
      </KeyboardWrapper>
      <View style={[styles.buttons, { marginBottom: insets.bottom }]}>
        <View style={styles.textLink}>
          <Text style={styles.text}>
            {isSignUp ? "Already have an account? " : "No account?"}
          </Text>
          <TextButton
            onPress={() =>
              navigation.navigate(isSignUp ? "Sign-in" : "Sign-up")
            }
            text={isSignUp ? "Log in" : "Register"}
          />
        </View>
        <Button
          size={"large"}
          variant={"primary"}
          text={"Continue"}
          isDisable={!isValid}
          onPress={onSubmit}
          isLoading={isLoading}
        />
      </View>
    </View>
  );
};

export default AuthForm;
