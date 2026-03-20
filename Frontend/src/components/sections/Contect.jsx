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
      ScrollTrigger.getAll().forEach(t => t.kill());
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

      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      <div ref={headerRef} className="text-center mb-12 z-10 relative px-4">
        <h2 className="text-4xl md:text-6xl font-bold font-heading text-white mb-4">
          <span className="gradient-text pb-2 inline-block">Get In Touch</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Have a project in mind, looking for a developer, or just want to say hi? Feel free to drop a message!
        </p>
      </div>

      <div
        ref={formRef}
        className="w-full max-w-3xl px-6 z-10"
      >
        <div className="glass p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/10 relative overflow-hidden group active:border-white/20 transition-colors">
          {/* Subtle animated border top */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="flex flex-col space-y-2">
              <label htmlFor="name" className="text-gray-300 text-sm font-medium ml-2">Your Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label htmlFor="email" className="text-gray-300 text-sm font-medium ml-2">Your Email</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all duration-300"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col space-y-2 mb-8">
            <label htmlFor="message" className="text-gray-300 text-sm font-medium ml-2">Message</label>
            <textarea
              rows="5"
              placeholder="Tell me about your project..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 resize-y"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="flex justify-center">
            <button
              className="group relative flex items-center justify-center px-10 py-4 text-base font-semibold text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] hover:-translate-y-1 w-full md:w-auto"
              onClick={sendMain}
            >
              <span className="mr-2">Send Message</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contect;