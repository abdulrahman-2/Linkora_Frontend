import Button from "@/components/form/Button";
import Form from "@/components/form/Form";
import Input from "@/components/form/Input";

const SigninForm = ({ onSubmit, schema }) => {
  return (
    <Form
      schema={schema}
      defaultValues={{ email: "", password: "" }}
      onSubmit={onSubmit}
      className="w-full"
    >
      <Input name="email" label="Email" placeholder="Enter your email" />

      <Input
        name="password"
        label="Password"
        type="password"
        placeholder="Enter your password"
      />

      <Button type="submit" className="w-full">
        Login
      </Button>
    </Form>
  );
};

export default SigninForm;
