import { GetFavouritePostsDocument } from "../../../../entities/feed/favorites-feed/api/get-favorites-posts.generated";
import { useLikePostMutation } from "../api/like-post.generated";
import { useUnlikePostMutation } from "../api/unlike-post.generated";

export const useLikePost = (postId: string, isLiked: boolean) => {
  const [likePostMutation] = useLikePostMutation({
    variables: { id: postId },
    refetchQueries: [GetFavouritePostsDocument],
  });
  const [unlikePostMutation] = useUnlikePostMutation({
    variables: { id: postId },
    refetchQueries: [GetFavouritePostsDocument],
  });

  const likeToggle = async () => {
    if (!isLiked) {
      await likePostMutation();
    } else {
      await unlikePostMutation();
    }
  };

  return { likeToggle };
};
