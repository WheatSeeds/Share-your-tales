import { InputDefaultField } from "../../../../shared/ui/inputs/input-default/ui/input-default-field";
import { InputPasswordField } from "../../../../shared/ui/inputs/input-password/input-password-field";
import AuthForm from "../../../../widgets/auth-form/ui/auth-form";
import { useSignInForm } from "../model/use-sign-in-form";
import { useSignInSubmit } from "../model/use-sign-in-submit";

const SignInForm = () => {
  const { control, handleSubmit, formState, setError } = useSignInForm();
  const { onSubmit, isLoading } = useSignInSubmit(setError);
  return (
    <AuthForm
      title={"Log in"}
      onSubmit={handleSubmit(onSubmit)}
      isValid={formState.isValid}
    >
      <InputDefaultField
        name="email"
        label="E-mail"
        control={control}
        placeholder="Enter your e-mail"
      />
      <InputPasswordField
        name="password"
        label="Password"
        control={control}
        placeholder="Enter your password"
        isLoading={isLoading}
      />
    </AuthForm>
  );
};

export default SignInForm;
