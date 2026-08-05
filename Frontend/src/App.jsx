import { useEffect } from "react";
import gsap from "gsap";
import { Outlet } from "react-router-dom";
import CustomCursor from "./components/components/CustomCursor";

const App = () => {
  useEffect(() => {
    gsap.to("body", {
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
    });
    // Native smooth scroll to top instead of missing GSAP plugin
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative w-full overflow-x-hidden bg-white">
      <CustomCursor />
      
      {/* Central top teal architectural glow */}
      <div className="fixed top-[-20%] left-1/2 -translate-x-1/2 w-[70%] h-[50%] rounded-full bg-[#00b8b8]/[0.03] blur-[100px] pointer-events-none z-0"></div>
      
      <main className="flex-grow w-full z-10 relative">
        <Outlet />
      </main>
    </div>
  );
};

export default App;
