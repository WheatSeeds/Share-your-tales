import React from "react";

import { useScroll } from "../../../../shared/hooks/use-scroll/use-scroll";
import EmptyComponent from "../../../../shared/ui/post-list/empty-component/ui/empty-component";
import PostList from "../../../../shared/ui/post-list/ui/post-list";
import { useGetFavouritePostsQuery } from "../api/get-favorites-posts.generated";

const FavoritesFeed = () => {
  const { data, fetchMore } = useGetFavouritePostsQuery({
    variables: {
      limit: 10,
    },
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });

  const posts = data?.favouritePosts.data || [];
  const cursor = data?.favouritePosts.pageInfo?.afterCursor || null;

  const { onEndReached } = useScroll({
    fetchMore,
    cursor,
    variables: { limit: 10 },
  });

  return (
    <PostList
      data={posts}
      emptyComponent={
        <EmptyComponent text="You haven't added anything\n to your favorites yet" />
      }
      onEndReached={onEndReached}
    />
  );
};

export default FavoritesFeed;
