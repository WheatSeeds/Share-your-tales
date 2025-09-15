import React from "react";
import { Pressable, Text } from "react-native";

import SvgTrash from "../../../../assets/icons/components/trash";
import { useTheme } from "../../../../hooks/use-theme/use-theme";
import { getStyles } from "./styles/get-styles";

type DeleteButtonProps = {
  onPress: () => void;
};

const DeleteButton = ({ onPress }: DeleteButtonProps) => {
  const { theme } = useTheme();
  const { root, text } = getStyles({ theme });
  return (
    <Pressable onPress={onPress} style={root}>
      <SvgTrash />
      <Text style={text}>Delete</Text>
    </Pressable>
  );
};

export default DeleteButton;
