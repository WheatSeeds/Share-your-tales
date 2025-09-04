import { gql } from "@apollo/client";
import * as Apollo from "@apollo/client";

import * as Types from "../../../shared/api/types";
const defaultOptions = {} as const;
export type EditProfileMutationVariables = Types.Exact<{
  input: Types.EditProfileRequest;
}>;

export type EditProfileMutation = {
  __typename?: "Mutation";
  userEditProfile: {
    __typename?: "EditProfileResponse";
    user?: {
      __typename?: "UserModel";
      id: string;
      email: string;
      firstName?: string | null;
      lastName?: string | null;
      avatarUrl?: string | null;
      gender?: string | null;
      birthDate?: string | null;
      country?: string | null;
      phone?: string | null;
    } | null;
    problem?:
      | { __typename?: "EmailAlreadyUsedProblem"; message: string }
      | { __typename?: "PhoneAlreadyUsedProblem"; message: string }
      | null;
  };
};

export const EditProfileDocument = gql`
  mutation EditProfile($input: EditProfileRequest!) {
    userEditProfile(input: $input) {
      user {
        id
        email
        firstName
        lastName
        avatarUrl
        gender
        birthDate
        country
        phone
      }
      problem {
        ... on EmailAlreadyUsedProblem {
          message
        }
        ... on PhoneAlreadyUsedProblem {
          message
        }
      }
    }
  }
`;
export type EditProfileMutationFn = Apollo.MutationFunction<
  EditProfileMutation,
  EditProfileMutationVariables
>;

/**
 * __useEditProfileMutation__
 *
 * To run a mutation, you first call `useEditProfileMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useEditProfileMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [editProfileMutation, { data, loading, error }] = useEditProfileMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useEditProfileMutation(
  baseOptions?: Apollo.MutationHookOptions<
    EditProfileMutation,
    EditProfileMutationVariables
  >,
) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useMutation<EditProfileMutation, EditProfileMutationVariables>(
    EditProfileDocument,
    options,
  );
}
export type EditProfileMutationHookResult = ReturnType<
  typeof useEditProfileMutation
>;
export type EditProfileMutationResult =
  Apollo.MutationResult<EditProfileMutation>;
export type EditProfileMutationOptions = Apollo.BaseMutationOptions<
  EditProfileMutation,
  EditProfileMutationVariables
>;
