import { Route, Routes } from "react-router-dom";

import AuthLayout from "./components/layout/AuthLayout";
import MainLayout from "./components/layout/MainLayout";

import Home from "./routes/Home";
import Signin from "./routes/auth/Signin";
import Signup from "./routes/auth/Signup";

const App = () => {
  return (
    <Routes>
      {/* Public / Auth routes */}
      <Route element={<AuthLayout />}>
        <Route path="/" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      {/* Protected / Main app routes */}
      <Route element={<MainLayout />}>
        <Route path="/home" element={<Home />} />
      </Route>
    </Routes>
  );
};

export default App;
