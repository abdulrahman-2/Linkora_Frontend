import { Button as ShadButton } from "@/components/ui/button";

const Button = ({ children, ...props }) => {
  return <ShadButton {...props}>{children}</ShadButton>;
};

export default Button;
