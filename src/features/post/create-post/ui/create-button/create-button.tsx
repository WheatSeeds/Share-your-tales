import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import React from "react";

import SvgPlus from "../../../../../shared/assets/icons/components/plus";
import { MyPostsStackParamList } from "../../../../../shared/lib/routing/main-stack/types/types";
import { IconButton } from "../../../../../shared/ui/buttons/icon-button/ui/icon-button";
import { styles } from "./styles/styles";

type NavigationProp = StackNavigationProp<MyPostsStackParamList, "MyPostsFeed">;

const CreateButton = () => {
  const navigation = useNavigation<NavigationProp>();
  return (
    <IconButton
      size={"large"}
      variant={"primary"}
      icon={<SvgPlus />}
      style={styles.root}
      onPress={() => navigation.navigate("CreatePost")}
    />
  );
};

export default CreateButton;
