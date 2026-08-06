import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import axios from 'axios';

gsap.registerPlugin(ScrollTrigger);

const Contect = () => {
  const contectRef = useRef(null);
  const formRef = useRef(null);
  const headerRef = useRef(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const showError = (msg) => {
    setError(true);
    setErrorMessage(msg);
    setTimeout(() => {
      setError(false);
      setErrorMessage("");
    }, 5000);
  };

  const sendMain = async () => {
    if (name === "" || message === "") {
      showError("Please fill all the fields");
      return;
    }

    // Validate email form with regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showError("Please enter a valid email address");
      return;
    }

    setError(false);
    setErrorMessage("");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("content", message);

    setIsLoading(true);
    try {
      const response = await axios.post("/api/send-mail", formData);
      if (response.status === 200) {
        setSuccess(true);
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch (error) {
      console.log(error);
      showError("Something went wrong");
    } finally {
      setIsLoading(false);
    }

    // Hide success message after 5 seconds
    setTimeout(() => {
      setSuccess(false);
    }, 5000);
  }

  useEffect(() => {
    // GSAP animations for the contact section
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: contectRef.current,
        start: "top 80%",
        end: "top 50%",
        toggleActions: "play none none reverse",
      }
    });

    tl.fromTo(headerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    ).fromTo(formRef.current,
      { opacity: 0, y: 40, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.2)" },
      "-=0.4"
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      id="contect"
      ref={contectRef}
      className="flex w-full min-h-[80vh] py-24 flex-col items-center justify-center relative z-10"
    >
      {/* Toast Popups */}
      <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-3 pointer-events-none">
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 backdrop-blur-md text-red-500 px-6 py-3 rounded-2xl shadow-[0_10px_30px_rgba(239,68,68,0.2)] flex items-center gap-3 transition-all duration-300">
            <i className="ri-error-warning-line text-xl"></i>
            <span className="font-medium">{errorMessage}</span>
          </div>
        )}
        {success && (
          <div className="bg-green-500/10 border border-green-500/50 backdrop-blur-md text-green-500 px-6 py-3 rounded-2xl shadow-[0_10px_30px_rgba(34,197,94,0.2)] flex items-center gap-3 transition-all duration-300">
            <i className="ri-checkbox-circle-line text-xl"></i>
            <span className="font-medium">Message sent successfully!</span>
          </div>
        )}
      </div>

      {/* Removed Background ambient glow for cleaner look */}

      <div ref={headerRef} className="text-center mb-12 z-10 relative px-4">
        <h2 className="text-4xl md:text-5xl font-bold font-heading text-black mb-4 uppercase tracking-tighter">
          Get In <span className="text-[#00b8b8]">Touch</span>
        </h2>
        <p className="text-zinc-500 text-sm md:text-base font-sans max-w-xl mx-auto">
          Have a project in mind, looking for a developer, or just want to say hi? Feel free to drop a message!
        </p>
      </div>

      <div
        ref={formRef}
        className="w-full max-w-2xl px-6 z-10"
      >
        <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-black/5 relative overflow-hidden group">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="flex flex-col space-y-2">
              <label htmlFor="name" className="text-[#00b8b8] text-xs font-mono font-bold tracking-widest uppercase ml-2">Your Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full bg-[#fafafa] border border-black/10 rounded-xl px-5 py-4 text-black placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#00b8b8] focus:border-[#00b8b8] transition-all duration-300"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label htmlFor="email" className="text-[#00b8b8] text-xs font-mono font-bold tracking-widest uppercase ml-2">Your Email</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full bg-[#fafafa] border border-black/10 rounded-xl px-5 py-4 text-black placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#00b8b8] focus:border-[#00b8b8] transition-all duration-300"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col space-y-2 mb-8">
            <label htmlFor="message" className="text-[#00b8b8] text-xs font-mono font-bold tracking-widest uppercase ml-2">Message</label>
            <textarea
              rows="5"
              placeholder="Tell me about your project..."
              className="w-full bg-[#fafafa] border border-black/10 rounded-xl px-5 py-4 text-black placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#00b8b8] focus:border-[#00b8b8] transition-all duration-300 resize-y"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="flex justify-center">
            <button
              className="group relative flex items-center justify-center px-12 h-12 text-xs font-mono font-bold text-white uppercase tracking-widest transition-all duration-300 bg-[#008080] hover:bg-[#006666] shadow-[0_4px_14px_rgba(0,128,128,0.3)] hover:shadow-[0_6px_20px_rgba(0,128,128,0.5)] w-full md:w-auto hover:-translate-y-1 rounded-full disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-[0_4px_14px_rgba(0,128,128,0.3)]"
              onClick={sendMain}
              disabled={isLoading}
            >
              <span className="mr-2">{isLoading ? "Sending..." : "Send Message"}</span>
              {isLoading ? (
                <i className="ri-loader-4-line text-lg animate-spin"></i>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contect;