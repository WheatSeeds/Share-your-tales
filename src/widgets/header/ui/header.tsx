import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useGetMeQuery } from "../../../features/profile/api/get-me.generated";
import SvgBackArrow from "../../../shared/assets/icons/components/back-arrow";
import Avatar from "../../../shared/ui/avatar/ui/avatar";
import { IconButton } from "../../../shared/ui/buttons/icon-button/ui/icon-button";
import { styles } from "./styles/styles";

type HeaderProps = {
  title?: string;
  variant: "primary" | "secondary";
};

const Header = ({ title, variant }: HeaderProps) => {
  const insets = useSafeAreaInsets();
  const { data } = useGetMeQuery();
  const navigation = useNavigation();
  return (
    <View
      style={[
        variant === "primary" ? styles.primary : styles.secondary,
        { marginTop: insets.top },
        styles.root,
      ]}
    >
      {variant === "primary" ? (
        <>
          <Text style={styles.titlePrimary}>
            {title ||
              `Hello ${data?.userMe.firstName || "..."} ${data?.userMe.lastName || ""}!`}
          </Text>
          <Avatar size={"small"} imageUrl={data?.userMe.avatarUrl || ""} />
        </>
      ) : (
        <>
          <IconButton
            size={"extra_small"}
            variant={"tertiary"}
            icon={<SvgBackArrow />}
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          />
          <Text style={styles.titleSecondary}>{title}</Text>
        </>
      )}
    </View>
  );
};

export default Header;
