import React from "react";

import EmptyComponent from "../../../../widgets/post-list/empty-component/ui/empty-component";
import PostList from "../../../../widgets/post-list/ui/post-list";
import { useGetFavouritePostsQuery } from "../api/get-favorites-posts.generated";

const FavoritesFeed = () => {
  const { data } = useGetFavouritePostsQuery({
    variables: {
      limit: 10,
    },
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });

  const posts = data?.favouritePosts.data || [];
  return (
    <PostList
      data={posts}
      emptyComponent={
        <EmptyComponent
          text={"You haven't added anything\n to your favorites yet"}
        />
      }
    />
  );
};

export default FavoritesFeed;
