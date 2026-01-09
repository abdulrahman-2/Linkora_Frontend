import { useFormContext } from "react-hook-form";
import { Input as ShadInput } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Input = ({ name, label, type = "text", placeholder }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="space-y-2">
      {label && <Label htmlFor={name}>{label}</Label>}

      <ShadInput
        id={name}
        type={type}
        placeholder={placeholder}
        {...register(name)}
      />

      {errors[name] && (
        <p className="text-sm text-red-500">{errors[name]?.message}</p>
      )}
    </div>
  );
};

export default Input;
