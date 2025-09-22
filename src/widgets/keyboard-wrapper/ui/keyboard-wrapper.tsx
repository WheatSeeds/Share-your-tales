import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "../../../shared/hooks/use-theme/use-theme";
import { getStyles } from "./styles/get-styles";

type Props = {
  children: React.ReactNode;
};

const KeyboardWrapper = ({ children }: Props) => {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const { root, flex, scroll } = getStyles({
    theme,
    style: { paddingBottom: insets.bottom },
  });
  return (
    <KeyboardAvoidingView
      style={[flex, root]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}
    >
      <ScrollView
        contentContainerStyle={scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={flex}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default KeyboardWrapper;
