import { InputDefaultField } from "../../../../shared/ui/inputs/input-default/ui/input-default-field";
import { InputPasswordField } from "../../../../shared/ui/inputs/input-password/input-password-field";
import AuthForm from "../../../../widgets/auth-form/ui/auth-form";
import { useSignUpForm } from "../model/use-sign-up-form";
import { useSignUpSubmit } from "../model/use-sign-up-submit";

const SignUpForm = () => {
  const { control, handleSubmit, formState, getFieldState, setError } =
    useSignUpForm();
  const { onSubmit, isLoading } = useSignUpSubmit(setError);
  return (
    <AuthForm
      title={"Join us"}
      onSubmit={handleSubmit(onSubmit)}
      isLoading={isLoading}
      isValid={formState.isValid}
    >
      <InputDefaultField
        name="email"
        label="E-mail"
        control={control}
        placeholder="Enter your e-mail"
        hasSuccess={
          getFieldState("email").isTouched && !getFieldState("email").error
        }
      />
      <InputPasswordField
        name="password"
        label="Password"
        control={control}
        placeholder="Enter your password"
      />
      <InputPasswordField
        name="passwordConfirm"
        label="Confirm password"
        control={control}
        placeholder="Confirm your password"
        hasSuccess={
          getFieldState("passwordConfirm").isTouched &&
          !getFieldState("passwordConfirm").error
        }
      />
    </AuthForm>
  );
};

export default SignUpForm;
