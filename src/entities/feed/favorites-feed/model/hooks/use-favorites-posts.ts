import { useMemo } from "react";

import { useScroll } from "../../../../../shared/hooks/use-scroll/use-scroll";
import { useGetFavouritePostsQuery } from "../../api/get-favorites-posts.generated";

export const useFavouritePosts = () => {
  const { data, fetchMore } = useGetFavouritePostsQuery({
    variables: { limit: 10 },
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });

  const posts = useMemo(() => data?.favouritePosts.data || [], [data]);
  const cursor = data?.favouritePosts.pageInfo?.afterCursor || null;

  const { onEndReached } = useScroll({
    fetchMore,
    cursor,
    variables: { limit: 10 },
  });

  return { posts, onEndReached };
};
