import React from "react";
import { Image, Text, View } from "react-native";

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
  const { data } = useGetPostQuery({
    variables: { id: postId },
  });

  if (!data) return null;

  return (
    <View style={[variant === "preview" ? styles.preview : null]}>
      <View style={styles.header}>
        {variant === "preview" && (
          <Text style={styles.title}>{data.post.title}</Text>
        )}
        <Text style={styles.date}>{formatDate(data.post.createdAt)}</Text>
      </View>
      <Image
        style={styles.image}
        source={{ uri: data.post.mediaUrl }}
        resizeMode="cover"
      />
      {variant === "details" && <Text>{data.post.description}</Text>}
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
};

export default Post;
