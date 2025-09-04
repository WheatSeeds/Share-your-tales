import { useCallback, useState } from "react";

interface Props {
  fetchMore: (options: any) => Promise<any>;
  cursor: string | null | undefined;
  variables?: Record<string, any>;
}

export const useScroll = ({ fetchMore, cursor, variables = {} }: Props) => {
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const onEndReached = useCallback(async () => {
    if (isLoadingMore || !cursor || !hasMore) return;

    setIsLoadingMore(true);
    try {
      const result = await fetchMore({
        variables: {
          afterCursor: cursor,
          ...variables,
        },
      });

      const dataKey = Object.keys(result.data).find(
        (key) => key !== "__typename" && result.data[key]?.pageInfo,
      );

      if (dataKey && !result.data[dataKey].pageInfo.afterCursor) {
        setHasMore(false);
      }
    } finally {
      setIsLoadingMore(false);
    }
  }, [fetchMore, cursor, variables, isLoadingMore, hasMore]);

  return { onEndReached, isLoadingMore, hasMore };
};
