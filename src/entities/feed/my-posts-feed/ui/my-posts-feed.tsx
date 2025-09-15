import React from "react";

import CreateButton from "../../../../features/post/create-post/ui/create-button/create-button";
import EmptyComponent from "../../../../shared/ui/post-list/empty-component/ui/empty-component";
import PostList from "../../../../shared/ui/post-list/ui/post-list";
import { useMyPosts } from "../model/hooks/use-my-posts";

const MyPostsFeed = () => {
  const { posts, onEndReached } = useMyPosts();

  return (
    <>
      <PostList
        data={posts}
        emptyComponent={
          <EmptyComponent text="You haven't posted any posts yet" />
        }
        isSwipe={true}
        onEndReached={onEndReached}
      />
      <CreateButton />
    </>
  );
};

export default MyPostsFeed;
