import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";

import { useTheme } from "../../../shared/hooks/use-theme/use-theme";
import { MainStackParamList } from "../../../shared/lib/routing/main-stack/types/types";
import { formatDate } from "../../../shared/utils/format-date";
import PostActions from "../../../widgets/post/post-actions/ui/post-actions";
import PostAuthor from "../../../widgets/post/post-author/ui/post-author";
import { useGetPostQuery } from "../api/get-post.generated";
import { getStyles } from "./styles/get-styles";

type PostProps = {
  postId: string;
  variant?: "preview" | "details";
};

const Post = ({ variant = "preview", postId }: PostProps) => {
  const { data } = useGetPostQuery({ variables: { id: postId } });
  const navigation = useNavigation<StackNavigationProp<MainStackParamList>>();
  const { theme } = useTheme();
  const { preview, details, image, content, title, date, header, footer } =
    getStyles({ theme });
  if (!data) return null;

  const Content = (
    <View style={[variant === "preview" ? preview : details]}>
      <View style={header}>
        {variant === "preview" && (
          <Text style={title} numberOfLines={1} ellipsizeMode="tail">
            {data.post.title}
          </Text>
        )}
        <Text style={date}>{formatDate(data.post.createdAt)}</Text>
      </View>
      <Image
        style={image}
        source={{ uri: data.post.mediaUrl }}
        resizeMode="cover"
      />
      {variant === "details" && (
        <Text style={content}>{data.post.description}</Text>
      )}
      <View style={footer}>
        <PostAuthor author={data.post.author} />
        <PostActions
          likesCount={data.post.likesCount}
          isLiked={data.post.isLiked}
          postId={data.post.id}
        />
      </View>
    </View>
  );

  if (variant === "preview") {
    return (
      <Pressable onPress={() => navigation.navigate("PostDetails", { postId })}>
        {Content}
      </Pressable>
    );
  }

  return Content;
};

export default Post;
