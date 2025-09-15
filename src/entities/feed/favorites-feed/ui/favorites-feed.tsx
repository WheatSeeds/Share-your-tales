import React from "react";

import EmptyComponent from "../../../../shared/ui/post-list/empty-component/ui/empty-component";
import PostList from "../../../../shared/ui/post-list/ui/post-list";
import { useFavouritePosts } from "../model/hooks/use-favorites-posts";

const FavoritesFeed = () => {
  const { posts, onEndReached } = useFavouritePosts();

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
