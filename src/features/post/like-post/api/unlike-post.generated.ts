import { gql } from "@apollo/client";
import * as Apollo from "@apollo/client";

import * as Types from "../../../../shared/api/types";
const defaultOptions = {} as const;
export type UnlikePostMutationVariables = Types.Exact<{
  id: Types.Scalars["String"]["input"];
}>;

export type UnlikePostMutation = {
  __typename?: "Mutation";
  postUnlike: {
    __typename?: "PostModel";
    id: string;
    isLiked: boolean;
    likesCount: number;
  };
};

export const UnlikePostDocument = gql`
  mutation UnlikePost($id: String!) {
    postUnlike(input: { id: $id }) {
      id
      isLiked
      likesCount
    }
  }
`;
export type UnlikePostMutationFn = Apollo.MutationFunction<
  UnlikePostMutation,
  UnlikePostMutationVariables
>;

/**
 * __useUnlikePostMutation__
 *
 * To run a mutation, you first call `useUnlikePostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUnlikePostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [unlikePostMutation, { data, loading, error }] = useUnlikePostMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useUnlikePostMutation(
  baseOptions?: Apollo.MutationHookOptions<
    UnlikePostMutation,
    UnlikePostMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useMutation<UnlikePostMutation, UnlikePostMutationVariables>(
    UnlikePostDocument,
    options,
  );
}
export type UnlikePostMutationHookResult = ReturnType<
  typeof useUnlikePostMutation
>;
export type UnlikePostMutationResult =
  Apollo.MutationResult<UnlikePostMutation>;
export type UnlikePostMutationOptions = Apollo.BaseMutationOptions<
  UnlikePostMutation,
  UnlikePostMutationVariables
>;
