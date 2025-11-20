import { useEffect } from "react";
import gsap from "gsap";
import { Outlet } from "react-router-dom";

const App = () => {
  useEffect(() => {
    gsap.to("body", {
      opacity: 1,
      duration: 1,
    });
  }, []);

  return (
    <div className="min-h-screen flex bg-slate-50 text-black flex-col">
      <Outlet />
    </div>
  );
};

export default App;
