import React, { useState, useEffect } from "react";
import MyDocument from "../components/MyDocument.jsx";
import { PDFViewer, PDFDownloadLink } from "@react-pdf/renderer";

const Resume = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (isMobile) {
    return (
      <div className="flex flex-col items-center justify-center w-full min-h-screen bg-[#020617] text-white p-6 relative z-10 pt-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>
        
        <i className="ri-file-pdf-2-line text-7xl text-blue-500 mb-6 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]"></i>
        <h2 className="text-3xl font-bold mb-4 font-heading text-center">Resume Document</h2>
        <p className="text-gray-400 mb-10 text-center max-w-sm leading-relaxed">
          Inline PDF viewing is not well-supported on mobile browsers. Please download the resume to view it seamlessly on your device.
        </p>
        
        <PDFDownloadLink
          document={<MyDocument />}
          fileName="Akshay_Kumar_Resume.pdf"
          className="group relative flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] hover:-translate-y-1"
        >
          {({ loading }) => (
            <>
              <span className="mr-3">{loading ? "Generating PDF..." : "Download Resume"}</span>
              {!loading && <i className="ri-download-2-line text-xl group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform"></i>}
              {loading && <i className="ri-loader-4-line text-xl animate-spin"></i>}
            </>
          )}
        </PDFDownloadLink>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-[#020617] pt-[70px]">
      <PDFViewer className="w-full h-full border-none">
        <MyDocument />
      </PDFViewer>
    </div>
  );
};

export default Resume;