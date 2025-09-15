import { gql } from "@apollo/client";
import * as Apollo from "@apollo/client";

import * as Types from "../../../shared/api/types";
const defaultOptions = {} as const;
export type GetPostQueryVariables = Types.Exact<{
  id: Types.Scalars["String"]["input"];
}>;

export type GetPostQuery = {
  __typename?: "Query";
  post: {
    __typename?: "PostModel";
    id: string;
    title: string;
    description: string;
    mediaUrl: string;
    likesCount: number;
    isLiked: boolean;
    createdAt: string;
    updatedAt: string;
    author: {
      __typename?: "UserModel";
      id: string;
      firstName?: string | null;
      lastName?: string | null;
      avatarUrl?: string | null;
    };
  };
};

export const GetPostDocument = gql`
  query GetPost($id: String!) {
    post(input: { id: $id }) {
      id
      title
      description
      mediaUrl
      likesCount
      isLiked
      createdAt
      updatedAt
      author {
        id
        firstName
        lastName
        avatarUrl
      }
    }
  }
`;

/**
 * __useGetPostQuery__
 *
 * To run a query within a React component, call `useGetPostQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPostQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPostQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetPostQuery(
  baseOptions: Apollo.QueryHookOptions<GetPostQuery, GetPostQueryVariables> &
    ({ variables: GetPostQueryVariables; skip?: boolean } | { skip: boolean }),
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery<GetPostQuery, GetPostQueryVariables>(
    GetPostDocument,
    options,
  );
}
export function useGetPostLazyQuery(
  baseOptions?: Apollo.LazyQueryHookOptions<
    GetPostQuery,
    GetPostQueryVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useLazyQuery<GetPostQuery, GetPostQueryVariables>(
    GetPostDocument,
    options,
  );
}
export function useGetPostSuspenseQuery(
  baseOptions?:
    | Apollo.SkipToken
    | Apollo.SuspenseQueryHookOptions<GetPostQuery, GetPostQueryVariables>,
) {
  const options =
    baseOptions === Apollo.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions };
  return Apollo.useSuspenseQuery<GetPostQuery, GetPostQueryVariables>(
    GetPostDocument,
    options,
  );
}
export type GetPostQueryHookResult = ReturnType<typeof useGetPostQuery>;
export type GetPostLazyQueryHookResult = ReturnType<typeof useGetPostLazyQuery>;
export type GetPostSuspenseQueryHookResult = ReturnType<
  typeof useGetPostSuspenseQuery
>;
export type GetPostQueryResult = Apollo.QueryResult<
  GetPostQuery,
  GetPostQueryVariables
>;
