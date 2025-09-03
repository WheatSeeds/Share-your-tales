import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

import { GetMyPostsDocument } from "../../../../entities/feed/my-posts-feed/api/get-my-posts.generated";
import { MyPostsStackParamList } from "../../../../shared/lib/routing/main-stack/types/types";
import { useCreatePostMutation } from "../api/create-post.generated";
import { FormValues } from "./create-post-schema";

export const useCreatePostSubmit = () => {
  const [createPostMutation, { loading }] = useCreatePostMutation();
  const navigation =
    useNavigation<StackNavigationProp<MyPostsStackParamList>>();
  const onSubmit = async (data: FormValues) => {
    try {
      await createPostMutation({
        variables: {
          input: data,
        },
        refetchQueries: [GetMyPostsDocument],
      });
      navigation.navigate("MyPostsFeed");
    } catch {
      console.log("error");
    }
  };

  return { onSubmit, loading };
};
