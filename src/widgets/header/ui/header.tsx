import React from "react";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useGetMeQuery } from "../../../features/profile/api/get-me.generated";
import Avatar from "../../../shared/ui/avatar/ui/avatar";
import { styles } from "./styles/styles";

type HeaderProps = {
  title?: string;
  variant: "primary" | "secondary";
};

const Header = ({ title }: HeaderProps) => {
  const insets = useSafeAreaInsets();
  const { data } = useGetMeQuery();
  return (
    <View style={[styles.container, { marginTop: insets.top }]}>
      <Text style={styles.title}>
        {title ||
          `Hello ${data?.userMe.firstName || "..."} ${data?.userMe.lastName || ""}!`}
      </Text>
      <Avatar size={"small"} imageUrl={data?.userMe.avatarUrl || ""} />
    </View>
  );
};

export default Header;
