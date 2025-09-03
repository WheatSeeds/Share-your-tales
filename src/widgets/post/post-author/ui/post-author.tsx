import React from "react";
import { Text, View } from "react-native";

import { UserModel } from "../../../../shared/api/types";
import { useTheme } from "../../../../shared/hooks/use-theme/use-theme";
import Avatar from "../../../../shared/ui/avatar/ui/avatar";
import { getStyles } from "./styles/get-styles";

type PostAuthorProps = {
  author: UserModel | undefined;
};

const PostAuthor = ({ author }: PostAuthorProps) => {
  const { theme } = useTheme();
  const { root, name } = getStyles({ theme });
  return (
    <View style={root}>
      <Avatar size={"small"} imageUrl={author?.avatarUrl || ""} />
      <Text style={name}>
        {author?.firstName} {author?.lastName}
      </Text>
    </View>
  );
};

export default PostAuthor;
