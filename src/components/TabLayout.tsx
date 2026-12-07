import { Outlet } from "react-router-dom";
import BottomNav from "./BottomNav";

export default function TabLayout() {
  return (
    <>
      <div className="no-scrollbar h-full overflow-y-auto pb-32">
        <Outlet />
      </div>
      <BottomNav />
    </>
  );
}
