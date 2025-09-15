import { gql } from "@apollo/client";
import * as Apollo from "@apollo/client";

import * as Types from "../../../../shared/api/types";
const defaultOptions = {} as const;
export type GetFavouritePostsQueryVariables = Types.Exact<{
  afterCursor?: Types.InputMaybe<Types.Scalars["String"]["input"]>;
  limit?: Types.InputMaybe<Types.Scalars["Int"]["input"]>;
}>;

export type GetFavouritePostsQuery = {
  __typename?: "Query";
  favouritePosts: {
    __typename?: "FindFavouritePostsPaginationResponse";
    data?: Array<{ __typename?: "PostModel"; id: string }> | null;
    pageInfo?: {
      __typename?: "PageAfterCursorInfo";
      afterCursor?: string | null;
      count: number;
      perPage: number;
    } | null;
  };
};

export const GetFavouritePostsDocument = gql`
  query GetFavouritePosts($afterCursor: String, $limit: Int) {
    favouritePosts(input: { afterCursor: $afterCursor, limit: $limit }) {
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
 * __useGetFavouritePostsQuery__
 *
 * To run a query within a React component, call `useGetFavouritePostsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetFavouritePostsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetFavouritePostsQuery({
 *   variables: {
 *      afterCursor: // value for 'afterCursor'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useGetFavouritePostsQuery(
  baseOptions?: Apollo.QueryHookOptions<
    GetFavouritePostsQuery,
    GetFavouritePostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery<
    GetFavouritePostsQuery,
    GetFavouritePostsQueryVariables
  >(GetFavouritePostsDocument, options);
}
export function useGetFavouritePostsLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<
    GetFavouritePostsQuery,
    GetFavouritePostsQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useLazyQuery<
    GetFavouritePostsQuery,
    GetFavouritePostsQueryVariables
  >(GetFavouritePostsDocument, options);
}
export function useGetFavouritePostsSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<
        GetFavouritePostsQuery,
        GetFavouritePostsQueryVariables
      >,
) {
  const options =
    baseOptions === Apollo.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return Apollo.useSuspenseQuery<
    GetFavouritePostsQuery,
    GetFavouritePostsQueryVariables
  >(GetFavouritePostsDocument, options);
}
export type GetFavouritePostsQueryHookResult = ReturnType<
  typeof useGetFavouritePostsQuery
>;
export type GetFavouritePostsLazyQueryHookResult = ReturnType<
  typeof useGetFavouritePostsLazyQuery
>;
export type GetFavouritePostsSuspenseQueryHookResult = ReturnType<
  typeof useGetFavouritePostsSuspenseQuery
>;
export type GetFavouritePostsQueryResult = Apollo.QueryResult<
  GetFavouritePostsQuery,
  GetFavouritePostsQueryVariables
>;
