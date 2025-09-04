import { DrawerNavigationProp } from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";
import React, { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useGetMeQuery } from "../../../features/profile/api/get-me.generated";
import SvgBackArrow from "../../../shared/assets/icons/components/back-arrow";
import { useTheme } from "../../../shared/hooks/use-theme/use-theme";
import { MainStackParamList } from "../../../shared/lib/routing/main-stack/types/types";
import Avatar from "../../../shared/ui/avatar/ui/avatar";
import { IconButton } from "../../../shared/ui/buttons/icon-button/ui/icon-button";
import { getStyles } from "./styles/get-styles";

type HeaderProps = {
  title?: string;
  variant: "primary" | "secondary";
  children?: ReactNode;
};

const Header = ({ title, variant, children }: HeaderProps) => {
  const insets = useSafeAreaInsets();
  const { data } = useGetMeQuery();
  const { theme } = useTheme();
  const { root, primary, titlePrimary, titleSecondary, secondary, backButton } =
    getStyles({ theme });
  type DrawerNav = DrawerNavigationProp<MainStackParamList>;
  const navigation = useNavigation<DrawerNav>();
  return (
    <View
      style={[
        variant === "primary" ? primary : secondary,
        { marginTop: insets.top },
        root,
      ]}
    >
      {variant === "primary" ? (
        <>
          <Text style={titlePrimary} numberOfLines={1} ellipsizeMode="tail">
            {title ||
              `Hello ${data?.userMe.firstName || "..."} ${data?.userMe.lastName || ""}!`}
          </Text>
          <Pressable onPress={() => navigation.openDrawer()}>
            <Avatar size={"small"} imageUrl={data?.userMe.avatarUrl || ""} />
          </Pressable>
        </>
      ) : (
        <>
          <IconButton
            size={"extra_small"}
            variant={"tertiary"}
            icon={<SvgBackArrow />}
            onPress={() => navigation.goBack()}
            style={backButton}
          />
          <Text style={titleSecondary}>{title}</Text>
          {children}
        </>
      )}
    </View>
  );
};

export default Header;
