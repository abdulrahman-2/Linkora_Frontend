import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen max-w-md mx-auto flex items-center justify-center bg-base-100">
      <Outlet />
    </div>
  );
};

export default AuthLayout;
