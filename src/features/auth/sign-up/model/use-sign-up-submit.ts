import { UseFormSetError } from "react-hook-form";

import { useAuth } from "../../../../shared/lib/auth/auth-context";
import { useSignUpMutation } from "../api/sign-up.generated";
import { FormValues } from "./sign-up-schema";

export const useSignUpSubmit = (setError: UseFormSetError<FormValues>) => {
  const [signUpMutation, { loading }] = useSignUpMutation();
  const { login } = useAuth();
  const onSubmit = async (data: FormValues) => {
    try {
      const response = await signUpMutation({ variables: { input: data } });
      const result = response.data?.userSignUp;
      if (result?.problem) {
        if (result?.problem.__typename === "EmailAlreadyUsedProblem") {
          setError("email", {
            type: "server",
            message: result.problem.message,
          });
        }
      }
      if (result?.token) {
        await login(result.token);
      }
    } catch {
      setError("password", {
        type: "server",
        message: "Validation error",
      });
    }
  };

  return { onSubmit, isLoading: loading };
};
