import { Outlet } from "react-router-dom";

/** Mobile app frame: full-screen on phones, centered device-style frame on desktop. */
export default function PhoneShell() {
  return (
    <div className="flex h-full w-full items-center justify-center sm:p-6">
      <div className="relative h-full w-full max-w-[430px] overflow-hidden bg-background sm:h-[min(900px,100%)] sm:rounded-[2.75rem] sm:border-[10px] sm:border-white sm:shadow-float">
        <Outlet />
      </div>
    </div>
  );
}
