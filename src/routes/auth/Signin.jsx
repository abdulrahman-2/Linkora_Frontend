import SigninForm from "@/features/auth/signin/signinForm";
import { signinSchema } from "@/features/auth/signin/signinSchema";

const Signin = () => {
  const onSubmit = (data) => {
    console.log(data);
  };

  return <SigninForm onSubmit={onSubmit} schema={signinSchema} />;
};

export default Signin;
