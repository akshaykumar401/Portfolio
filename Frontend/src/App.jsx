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
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative w-full overflow-hidden">
      <CustomCursor />
      {/* Background ambient glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px]"></div>
      </div>
      
      <main className="flex-grow w-full z-10 relative">
        <Outlet />
      </main>
    </div>
  );
};

export default App;
