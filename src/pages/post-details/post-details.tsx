import { RouteProp } from "@react-navigation/native";
import React from "react";

import Post from "../../entities/post/ui/post";
import { MainStackParamList } from "../../shared/lib/routing/main-stack/types/types";

type PostDetailsProps = {
  route: RouteProp<MainStackParamList, "PostDetails">;
};

export const PostDetails = ({ route }: PostDetailsProps) => {
  const { postId } = route.params;
  return <Post postId={postId} variant={"details"} />;
};
