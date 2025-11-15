import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

// By including the EmailJS script in index.html, the 'emailjs' object becomes available on the window.
// We declare it here to inform TypeScript about its existence and provide type safety.
declare global {
  interface Window {
    emailjs: {
      sendForm: (
        serviceID: string,
        templateID: string,
        form: HTMLFormElement,
        publicKey: string
      ) => Promise<any>;
    };
  }
}

const Contact: React.FC = () => {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setIsLoading(true);
    setError(null);

    // --- IMPORTANT ---
    // To make this form work, you need to:
    // 1. Sign up for EmailJS (https://www.emailjs.com/).
    // 2. Add a new service (e.g., Gmail).
    // 3. Create an email template. Your template should have variables like {{name}}, {{email}}, and {{message}}.
    // 4. Find your Service ID, Template ID, and Public Key in your EmailJS account.
    // 5. Replace the placeholder strings below with your actual credentials.
    const serviceID = "service_0uotxms";
    const templateID = "template_f4uuvlh";
    const publicKey = "RjaFlvW8flFuLD1ph";

    window.emailjs
      .sendForm(serviceID, templateID, form.current, publicKey)
      .then(
        () => {
          setIsLoading(false);
          setIsSubmitted(true);
          form.current?.reset();
        },
        (err: any) => {
          setIsLoading(false);
          setError("Failed to send message. Please try again later.");
          console.error("EmailJS Error:", err);
        }
      );
  };

  return (
    <AnimatedSection className="bg-[#111111]">
      <SectionHeader title="Get In Touch" />
      <p className="text-center text-lg text-gray-400 max-w-2xl mx-auto mb-12">
        I'm currently seeking new opportunities and challenges. Feel free to
        reach out if you have a project in mind or just want to connect.
      </p>
      <div className="max-w-xl mx-auto">
        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center p-8 bg-[#1a1a1a] border border-green-500/50 rounded-lg"
            >
              <h3 className="text-2xl font-bold text-green-400">Thank you!</h3>
              <p className="text-gray-300 mt-2">
                Your message has been sent successfully.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setError(null);
                }}
                className="mt-6 bg-cyan-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-cyan-700 transition-colors duration-300"
              >
                Send Another
              </button>
            </motion.div>
          ) : (
            <motion.form
              ref={form}
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  name="name" // EmailJS uses the 'name' attribute to identify fields
                  id="name"
                  required
                  className="w-full bg-[#1a1a1a] border border-gray-600 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email" // EmailJS uses the 'name' attribute
                  id="email"
                  required
                  className="w-full bg-[#1a1a1a] border border-gray-600 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  name="message" // EmailJS uses the 'name' attribute
                  id="message"
                  required
                  rows={5}
                  className="w-full bg-[#1a1a1a] border border-gray-600 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300"
                />
              </div>
              <div>
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ scale: isLoading ? 1 : 1.05 }}
                  whileTap={{ scale: isLoading ? 1 : 0.95 }}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </motion.button>
                {error && (
                  <p className="text-red-400 text-center mt-4">{error}</p>
                )}
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </AnimatedSection>
  );
};

export default Contact;
