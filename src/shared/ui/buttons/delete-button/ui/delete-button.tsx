import React from "react";
import { Pressable, Text } from "react-native";

import SvgTrash from "../../../../assets/icons/components/trash";
import { styles } from "./styles/styles";

type DeleteButtonProps = {
  onPress: () => void;
};

const DeleteButton = ({ onPress }: DeleteButtonProps) => {
  return (
    <Pressable onPress={onPress} style={styles.root}>
      <SvgTrash />
      <Text style={styles.text}>Delete</Text>
    </Pressable>
  );
};

export default DeleteButton;
