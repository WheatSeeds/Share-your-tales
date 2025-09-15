import { NativeStackScreenProps } from "@react-navigation/native-stack";

import Post from "../../entities/post/ui/post";
import { MainStackParamList } from "../../shared/lib/routing/main-stack/types/types";
import { AppRoutes } from "../../shared/navigation/app-routes";

type PostDetailsProps = NativeStackScreenProps<
  MainStackParamList,
  AppRoutes.PostDetails
>;

export const PostDetails = ({ route }: PostDetailsProps) => {
  const { postId } = route.params;
  return <Post postId={postId} variant="details" />;
};
