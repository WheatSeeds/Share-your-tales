import React from "react";

import CreateButton from "../../../../features/post/create-post/ui/create-button/create-button";
import EmptyComponent from "../../../../widgets/post-list/empty-component/ui/empty-component";
import PostList from "../../../../widgets/post-list/ui/post-list";
import { useGetMyPostsQuery } from "../api/get-my-posts.generated";

const MyPostsFeed = () => {
  const { data } = useGetMyPostsQuery({
    variables: {
      limit: 10,
    },
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });

  const posts = data?.myPosts.data || [];
  return (
    <>
      <PostList
        data={posts}
        emptyComponent={
          <EmptyComponent text={"You haven't posted any posts yet"} />
        }
        isSwipe={true}
      />
      <CreateButton />
    </>
  );
};

export default MyPostsFeed;
