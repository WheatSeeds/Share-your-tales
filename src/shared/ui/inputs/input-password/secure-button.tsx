import React, { FC } from "react";
import { Pressable } from "react-native";

import SvgEyeClosed from "../../../assets/icons/components/eye-closed";
import SvgEyeOpen from "../../../assets/icons/components/eye-open";

type SecureButtonProps = {
  isSecured: boolean;
  onPress: () => void;
  fill?: string;
};

export const SecureButton: FC<SecureButtonProps> = ({
  isSecured,
  onPress,
  fill,
}) => {
  return (
    <Pressable onPress={onPress}>
      {isSecured ? <SvgEyeClosed fill={fill} /> : <SvgEyeOpen fill={fill} />}
    </Pressable>
  );
};
