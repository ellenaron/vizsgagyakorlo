import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import UzenetDoboz from "../components/UzenetDoboz";

function Layout() {
  return (
    <div className="h-dvh flex flex-col overflow-hidden">
      <Navbar />
      <div className="relative flex-1 min-h-0">
        <UzenetDoboz />
        <div className="h-full overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;
