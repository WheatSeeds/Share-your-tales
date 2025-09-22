import { useMemo, useState } from "react";

import { PostFilterType } from "../../../../../shared/api/types";
import { useScroll } from "../../../../../shared/hooks/use-scroll/use-scroll";
import { useGetPostsQuery } from "../../api/get-posts.generated";

export const usePosts = () => {
  const [currentFilter, setCurrentFilter] = useState<PostFilterType>(
    PostFilterType.Top,
  );

  const { data, fetchMore } = useGetPostsQuery({
    variables: { type: currentFilter, limit: 10 },
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });

  const posts = useMemo(() => data?.posts.data || [], [data]);
  const cursor = data?.posts.pageInfo?.afterCursor || null;

  const { onEndReached } = useScroll({
    fetchMore,
    cursor,
    variables: { type: currentFilter, limit: 10 },
  });

  return { posts, onEndReached, currentFilter, setCurrentFilter };
};
