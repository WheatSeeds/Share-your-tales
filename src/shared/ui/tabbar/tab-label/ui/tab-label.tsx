import React from "react";
import { Text } from "react-native";

import { PALETTE } from "../../../../assets/styles/palette";
import { TYPOGRAPHY } from "../../../../assets/styles/typography";

type TabLabelProps = {
  label: string;
  focused: boolean;
};
export const TabLabel = ({ label, focused }: TabLabelProps) => (
  <Text
    style={{
      ...TYPOGRAPHY.Caption1_Regular_12,
      color: focused
        ? PALETTE["light"].textPositive
        : PALETTE["light"].textTertiary,
    }}
  >
    {label}
  </Text>
);
