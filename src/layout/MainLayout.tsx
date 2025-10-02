import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
type props = {
  children: ReactNode;
};
function MainLayout({ children }: props) {
  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div className="flex justify-center">{children}</div>
    </div>
  );
}

export default MainLayout;
