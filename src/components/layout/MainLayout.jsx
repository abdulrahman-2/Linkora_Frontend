import Navbar from "@/components/layout/Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-base-100">
      <Navbar />
      <main className="container mx-auto px-2 py-4 sm:px-4 sm:py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
