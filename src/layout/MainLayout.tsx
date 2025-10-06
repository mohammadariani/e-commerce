import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import { Toaster } from "react-hot-toast";
type props = {
  children: ReactNode;
};
function MainLayout({ children }: props) {
  return (
    <div className="flex">
      <Toaster position="top-right" />
      <div className="dark:bg-[var(--color-black)]">
        <Navbar />
      </div>
      <div className=" w-full h-screen  bg-[#EEEFF1] dark:bg-[var(--color-bg-dark)] dark:text-white">
        {children}
      </div>
    </div>
  );
}

export default MainLayout;
