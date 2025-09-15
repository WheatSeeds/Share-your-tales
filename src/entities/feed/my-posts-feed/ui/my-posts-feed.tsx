import React from "react";

import CreateButton from "../../../../features/post/create-post/ui/create-button/create-button";
import { useScroll } from "../../../../shared/hooks/use-scroll/use-scroll";
import EmptyComponent from "../../../../shared/ui/post-list/empty-component/ui/empty-component";
import PostList from "../../../../shared/ui/post-list/ui/post-list";
import { useGetMyPostsQuery } from "../api/get-my-posts.generated";

const MyPostsFeed = () => {
  const { data, fetchMore } = useGetMyPostsQuery({
    variables: {
      limit: 10,
    },
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });

  const posts = data?.myPosts.data || [];
  const cursor = data?.myPosts.pageInfo?.afterCursor || null;

  const { onEndReached } = useScroll({
    fetchMore,
    cursor,
    variables: { limit: 10 },
  });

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
