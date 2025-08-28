import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";

import { MainStackParamList } from "../../../shared/lib/routing/main-stack/types/types";
import { formatDate } from "../../../shared/utils/format-date";
import PostActions from "../../../widgets/post/post-actions/ui/post-actions";
import PostAuthor from "../../../widgets/post/post-author/ui/post-author";
import { useGetPostQuery } from "../api/get-post.generated";
import { styles } from "./styles/styles";

type PostProps = {
  postId: string;
  variant?: "preview" | "details";
};

const Post = ({ variant = "preview", postId }: PostProps) => {
  const { data } = useGetPostQuery({ variables: { id: postId } });
  const navigation = useNavigation<StackNavigationProp<MainStackParamList>>();

  if (!data) return null;

  const Content = (
    <View style={[variant === "preview" ? styles.preview : styles.details]}>
      <View style={styles.header}>
        {variant === "preview" && (
          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
            {data.post.title}
          </Text>
        )}
        <Text style={styles.date}>{formatDate(data.post.createdAt)}</Text>
      </View>
      <Image
        style={styles.image}
        source={{ uri: data.post.mediaUrl }}
        resizeMode="cover"
      />
      {variant === "details" && (
        <Text style={styles.content}>{data.post.description}</Text>
      )}
      <View style={styles.footer}>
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
