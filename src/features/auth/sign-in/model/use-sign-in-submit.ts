import { UseFormSetError } from "react-hook-form";

import { useAuth } from "../../../../shared/lib/auth/auth-context";
import { useSignInMutation } from "../api/sign-in.generated";
import { FormValues } from "./sign-in-schema";

export const useSignInSubmit = (setError: UseFormSetError<FormValues>) => {
  const [signInMutation, { loading }] = useSignInMutation();
  const { login } = useAuth();
  const onSubmit = async (data: FormValues) => {
    try {
      const response = await signInMutation({ variables: { input: data } });
      const result = response.data?.userSignIn;
      if (result?.problem) {
        setError("email", {
          type: "server",
          message: result.problem.message,
        });
        setError("password", {
          type: "server",
          message: result.problem.message,
        });
      }
      if (result?.token) {
        await login(result.token);
      }
    } catch (error) {
      console.error("Sign in error:", error);
    }
  };

  return { onSubmit, isLoading: loading };
};
