import { useMemo } from "react";

import { useScroll } from "../../../../../shared/hooks/use-scroll/use-scroll";
import { useGetMyPostsQuery } from "../../api/get-my-posts.generated";

export const useMyPosts = () => {
  const { data, fetchMore } = useGetMyPostsQuery({
    variables: { limit: 10 },
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });

  const posts = useMemo(() => data?.myPosts.data || [], [data]);
  const cursor = data?.myPosts.pageInfo?.afterCursor || null;

  const { onEndReached } = useScroll({
    fetchMore,
    cursor,
    variables: { limit: 10 },
  });

  return { posts, onEndReached };
};
