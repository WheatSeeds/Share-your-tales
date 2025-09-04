import { gql } from "@apollo/client";
import * as Apollo from "@apollo/client";

import * as Types from "../../../../shared/api/types";
const defaultOptions = {} as const;
export type GetMyPostsQueryVariables = Types.Exact<{
  afterCursor?: Types.InputMaybe<Types.Scalars["String"]["input"]>;
  limit?: Types.InputMaybe<Types.Scalars["Int"]["input"]>;
}>;

export type GetMyPostsQuery = {
  __typename?: "Query";
  myPosts: {
    __typename?: "FindMyPostsPaginationResponse";
    data?: Array<{ __typename?: "PostModel"; id: string }> | null;
    pageInfo?: {
      __typename?: "PageAfterCursorInfo";
      afterCursor?: string | null;
      count: number;
      perPage: number;
    } | null;
  };
};

export const GetMyPostsDocument = gql`
  query GetMyPosts($afterCursor: String, $limit: Int) {
    myPosts(input: { afterCursor: $afterCursor, limit: $limit }) {
      data {
        id
      }
      pageInfo {
        afterCursor
        count
        perPage
      }
    }
  }
`;

/**
 * __useGetMyPostsQuery__
 *
 * To run a query within a React component, call `useGetMyPostsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMyPostsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetMyPostsQuery({
 *   variables: {
 *      afterCursor: // value for 'afterCursor'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useGetMyPostsQuery(
  baseOptions?: Apollo.QueryHookOptions<
    GetMyPostsQuery,
    GetMyPostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery<GetMyPostsQuery, GetMyPostsQueryVariables>(
    GetMyPostsDocument,
    options,
  );
}
export function useGetMyPostsLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<
    GetMyPostsQuery,
    GetMyPostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useLazyQuery<GetMyPostsQuery, GetMyPostsQueryVariables>(
    GetMyPostsDocument,
    options,
  );
}
export function useGetMyPostsSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetMyPostsQuery,
        GetMyPostsQueryVariables
      >,
) {
  const options =
    baseOptions === Apollo.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return Apollo.useSuspenseQuery<GetMyPostsQuery, GetMyPostsQueryVariables>(
    GetMyPostsDocument,
    options,
  );
}
export type GetMyPostsQueryHookResult = ReturnType<typeof useGetMyPostsQuery>;
export type GetMyPostsLazyQueryHookResult = ReturnType<
  typeof useGetMyPostsLazyQuery
>;
export type GetMyPostsSuspenseQueryHookResult = ReturnType<
  typeof useGetMyPostsSuspenseQuery
>;
export type GetMyPostsQueryResult = Apollo.QueryResult<
  GetMyPostsQuery,
  GetMyPostsQueryVariables
>;
