import { DrawerNavigationProp } from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Text, View } from "react-native";

import { useGetMeQuery } from "../../../features/profile/api/get-me.generated";
import SvgExit from "../../../shared/assets/icons/components/exit";
import SvgMoon from "../../../shared/assets/icons/components/moon";
import SvgSun from "../../../shared/assets/icons/components/sun";
import SvgUser from "../../../shared/assets/icons/components/user";
import { useTheme } from "../../../shared/hooks/use-theme/use-theme";
import { useAuth } from "../../../shared/lib/auth/auth-context";
import { MainStackParamList } from "../../../shared/lib/routing/main-stack/types/types";
import Avatar from "../../../shared/ui/avatar/ui/avatar";
import TextButton from "../../../shared/ui/buttons/text-button/ui/text-button";
import { getStyles } from "./styles/get-styles";

const Menu = () => {
  const { logout } = useAuth();
  const { data } = useGetMeQuery();
  const { theme, toggleTheme } = useTheme();
  const { root, top, bottom, nav, profile, text } = getStyles({ theme });
  const navigation = useNavigation<DrawerNavigationProp<MainStackParamList>>();
  return (
    <View style={root}>
      <View style={top}>
        <View style={profile}>
          <Avatar size={"medium"} imageUrl={data?.userMe.avatarUrl || ""} />
          <Text style={text}>
            {data?.userMe.firstName || "Name"}{" "}
            {data?.userMe.lastName || "Last Name"}
          </Text>
        </View>

        <View style={nav}>
          <TextButton
            text={"Profile"}
            icon={<SvgUser fill={theme.color.controlTextButtonInitial} />}
            onPress={() => navigation.navigate("Profile")}
          />
          <TextButton
            text={"Exit"}
            onPress={logout}
            icon={<SvgExit fill={theme.color.controlTextButtonInitial} />}
          />
        </View>
      </View>

      <TextButton
        icon={
          theme.id === "light-theme" ? (
            <SvgSun fill={theme.color.controlTextButtonInitial} />
          ) : (
            <SvgMoon fill={theme.color.controlTextButtonInitial} />
          )
        }
        text={theme.id === "light-theme" ? "Light theme" : "Night theme"}
        onPress={toggleTheme}
        style={bottom}
      />
    </View>
  );
};

export default Menu;
