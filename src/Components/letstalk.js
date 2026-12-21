
import React, { useState, useContext } from "react";
import {
  FaPaperPlane,
  FaUser,
  FaEnvelope,
  FaCommentDots,
  FaArrowRight,
  FaCalendarAlt,
  FaRegClock,
  FaCheckCircle
} from "react-icons/fa";

import emailjs from "@emailjs/browser";
import { WebModeContext } from "./WebModeContext";
import Swal from "sweetalert2";

function LetsTalk() {
  const { webMode } = useContext(WebModeContext);
  const isLight = webMode === "Light";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: ""
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    const emailParams = {
      user_name: formData.name,
      user_email: formData.email,
      message: formData.feedback,
      rating: "Not provided",
      to_name: "Purvish Sharma"
    };

    emailjs
      .send(
        "service_z7r4rtd",
        "template_wfwfwsi",
        emailParams,
        "EHOESy6pHMf-5STpw"
      )
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Message Sent!",
          text: "Thanks for reaching out. I'll get back to you soon!",
          confirmButtonColor: "#171717",
          background: isLight ? "#ecdfcc" : "#172326",
          color: isLight ? "#171717" : "#ffffff"
        });

        setFormData({
          name: "",
          email: "",
          feedback: ""
        });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Something went wrong!",
          text: error.text || "Please try again later.",
          confirmButtonColor: "#d33"
        });
      })
      .finally(() => setLoading(false));
  };

  const inputClass = `w-full rounded-xl px-5 py-4 font-Karla text-base outline-none border transition-all duration-300 focus:ring-2 focus:ring-amber-600/40 ${
    isLight
      ? "bg-white/70 border-black/10 text-black placeholder:text-gray-500 focus:border-amber-700"
      : "bg-[#20292b] border-white/10 text-white placeholder:text-gray-400 focus:border-amber-500"
  }`;

  const mutedText = isLight ? "text-gray-600" : "text-gray-400";

  return (
    <section
      className={`min-h-screen w-full px-5 sm:px-10 lg:px-20 py-16 lg:py-24 ${
        isLight
          ? "bg-transparent text-[#171717]"
          : "bg-DarkModeBg text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        {/* <div className="mb-14 lg:mb-20">
          <p className="font-Karla font-bold uppercase tracking-[4px] text-sm text-amber-600 mb-4">
            HAVE A PROJECT IN MIND?
          </p>

          <h1 className="font-Teko font-bold text-6xl sm:text-7xl lg:text-8xl leading-[0.9]">
            LET'S TALK<span className="text-amber-600">.</span>
          </h1>

          <p className={`font-Karla text-base sm:text-lg mt-5 max-w-xl ${mutedText}`}>
            Good things start with a conversation. Tell me what you're
            working on, what you need help with, or simply say hello.
          </p>
        </div> */}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

          {/* Left Column */}
          <div className="flex flex-col justify-center h-full">

            <div>
              <h2 className="font-Teko text-4xl sm:text-5xl font-semibold leading-tight mb-5">
                GOT SOMETHING
                <br />
                IN MIND?
              </h2>

              <p className={`font-Karla text-lg leading-relaxed max-w-md ${mutedText}`}>
                Whether you need help managing orders, handling customers,
                organising business operations or managing your daily
                workload, I'd love to hear about it.
              </p>

              <div className="mt-10 space-y-6">

                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isLight ? "bg-black text-white" : "bg-[#ecdfcc] text-black"
                  }`}>
                    <FaEnvelope size={18} />
                  </div>

                  <div>
                    <p className={`font-Karla text-sm ${mutedText}`}>
                      Prefer sending a message?
                    </p>
                    <p className="font-Karla font-bold text-lg">
                      Use the contact form
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isLight ? "bg-black text-white" : "bg-[#ecdfcc] text-black"
                  }`}>
                    <FaRegClock size={18} />
                  </div>

                  <div>
                    <p className={`font-Karla text-sm ${mutedText}`}>
                      Response time
                    </p>
                    <p className="font-Karla font-bold text-lg">
                      I'll get back to you as soon as I can.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Calendly CTA */}
            <div className={`mt-14 p-7 sm:p-8 rounded-2xl border ${
              isLight
                ? "border-black/10 bg-white/30"
                : "border-white/10 bg-[#172326]"
            }`}>
              <div className="flex items-center gap-3 mb-3">
                <FaCalendarAlt className="text-amber-600 text-xl" />
                <p className="font-Karla font-bold text-lg">
                  Prefer a face-to-face conversation?
                </p>
              </div>

              <p className={`font-Karla text-sm leading-relaxed mb-6 ${mutedText}`}>
                Book a convenient 30-minute slot on my calendar.
                Let's discuss how I can support your business.
              </p>

              <a
                href="https://calendly.com/premsharma786zx/30min"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-3 px-6 py-3 rounded-lg font-Karla font-bold text-sm transition-all duration-300 hover:gap-5 ${
                  isLight
                    ? "bg-black text-white hover:bg-amber-600"
                    : "bg-[#ecdfcc] text-black hover:bg-amber-500"
                }`}
              >
                Schedule a Meeting
                <FaArrowRight />
              </a>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className={`rounded-2xl p-6 sm:p-9 lg:p-10 border ${
            isLight
              ? "bg-white/50 border-black/10 shadow-xl shadow-black/5"
              : "bg-[#172326] border-white/10 shadow-xl shadow-black/20"
          }`}>

            <div className="mb-8">
              <h2 className="font-Teko font-semibold text-4xl sm:text-5xl">
                SEND A MESSAGE
              </h2>

              <p className={`font-Karla mt-2 ${mutedText}`}>
                Fill in the details below and I'll be in touch.
              </p>
            </div>

            <form onSubmit={sendEmail} className="space-y-6">

              {/* Name */}
              <div>
                <label className="flex items-center gap-2 font-Karla font-bold text-sm mb-3">
                  <FaUser className="text-amber-600" />
                  YOUR NAME
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your name"
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label className="flex items-center gap-2 font-Karla font-bold text-sm mb-3">
                  <FaEnvelope className="text-amber-600" />
                  YOUR EMAIL
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email address"
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div>
                <label className="flex items-center gap-2 font-Karla font-bold text-sm mb-3">
                  <FaCommentDots className="text-amber-600" />
                  YOUR MESSAGE
                </label>

                <textarea
                  name="feedback"
                  value={formData.feedback}
                  onChange={handleInputChange}
                  required
                  rows="6"
                  placeholder="Tell me a little about what you have in mind..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-Karla font-bold transition-all duration-300 hover:scale-[1.02] ${
                  isLight
                    ? "bg-black text-white hover:bg-amber-600"
                    : "bg-[#ecdfcc] text-black hover:bg-amber-500"
                } ${
                  loading ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                {loading ? (
                  "SENDING YOUR MESSAGE..."
                ) : (
                  <>
                    <FaPaperPlane />
                    SEND MESSAGE
                    <FaArrowRight />
                  </>
                )}
              </button>

              <p className={`text-center text-xs font-Karla ${mutedText}`}>
                <FaCheckCircle className="inline mr-1 text-amber-600" />
                Your message will be sent directly to my inbox.
              </p>

            </form>
          </div>
        </div>

        {/* Bottom Note */}
        <div className={`mt-20 pt-8 border-t text-center ${
          isLight ? "border-black/10" : "border-white/10"
        }`}>
          <p className={`font-Karla text-sm ${mutedText}`}>
            No complicated process. Just a conversation.
          </p>
        </div>

      </div>
    </section>
  );
}

export default LetsTalk;
