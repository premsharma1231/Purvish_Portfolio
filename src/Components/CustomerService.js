
import React, { useContext } from "react";
import {
  FaHeadset,
  FaEnvelope,
  FaPhoneAlt,
  FaUsers,
  FaCheck
} from "react-icons/fa";
import { WebModeContext } from "./WebModeContext";

const CustomerService = () => {
  const { webMode } = useContext(WebModeContext);
  const isLight = webMode === "Light";

  const services = [
    {
      number: "01",
      icon: <FaHeadset />,
      title: "Customer Support",
      price: "1,440",
      features: [
        "Customer Query Handling",
        "Product & Service Assistance",
        "Complaint Management",
        "Customer Follow-ups",
        "Issue Resolution"
      ]
    },
    {
      number: "02",
      icon: <FaEnvelope />,
      title: "Email Support",
      price: "1,440",
      features: [
        "Customer Email Management",
        "Inbox Monitoring",
        "Response & Follow-ups",
        "Order-related Enquiries",
        "Email Communication"
      ]
    },
    {
      number: "03",
      icon: <FaPhoneAlt />,
      title: "Phone Support",
      price: "1,440",
      features: [
        "Inbound Call Handling",
        "Customer Assistance",
        "Call Follow-ups",
        "Appointment Coordination",
        "Call Documentation"
      ]
    },
    {
      number: "04",
      icon: <FaUsers />,
      title: "Hybrid Support",
      price: "2,690",
      features: [
        "Phone & Email Support",
        "Live Customer Assistance",
        "CRM Management",
        "Customer Relationship Management",
        "Back-Office Coordination"
      ]
    }
  ];

  return (
    <section
      className={`min-h-screen py-16 px-5 sm:px-8 lg:px-12 ${
        isLight
          ? "bg-transparent text-black"
          : "bg-DarkModeBg text-white"
      }`}
    >

      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-14">

        <p className="font-Karla uppercase tracking-[3px] text-md font-bold text-amber-500 mb-5">
          CUSTOMER SERVICE SOLUTIONS
        </p>

        <h1 className="font-Karla font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
          Exceptional Customer Experiences, Every Time.
        </h1>

        <p className={`font-Karla mt-5 text-base sm:text-lg max-w-3xl ${
          isLight ? "text-gray-600" : "text-gray-400"
        }`}>
          Reliable customer support solutions to help your business
          build stronger relationships, improve customer satisfaction
          and deliver a seamless customer experience.
        </p>

      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {services.map((service) => (

          <div
            key={service.number}
            className={`relative flex flex-col p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
              isLight
                ? "bg-[#fffaf2] border-[#e5d8c5] shadow-lg"
                : "bg-[#172326] border-gray-700 shadow-xl"
            }`}
          >

            {/* Icon and Number */}
            <div className="flex justify-between items-center mb-6">
              <div className="text-3xl text-black">
                {service.icon}
              </div>

              <span className={`font-Teko text-3xl ${
                isLight ? "text-gray-300" : "text-gray-600"
              }`}>
                {service.number}
              </span>
            </div>

            {/* Package Name */}
            <h2 className="font-Karla font-semibold text-xl sm:text-2xl text-center min-h-[65px] flex items-center justify-center">
              {service.title}
            </h2>

            {/* Price */}
            <div className="text-center mt-5">
              <p className="font-Karla font-bold text-4xl sm:text-5xl tracking-tight">
                ${service.price}
                <span className="text-xl font-medium">/mo</span>
              </p>

              <p className={`font-Karla uppercase text-xs tracking-widest mt-3 ${
                isLight ? "text-gray-600" : "text-gray-400"
              }`}>
                MONTHLY
              </p>
            </div>

            {/* Setup Fee */}
            <p className="font-Karla text-sm font-semibold text-[#be8631] text-center mt-7 mb-6">
              ONE TIME SETUP FEE: $499
            </p>

            {/* Features */}
            <div className="space-y-4 flex-grow">
              {service.features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 font-Karla text-sm ${
                    isLight ? "text-gray-700" : "text-gray-300"
                  }`}
                >
                  <FaCheck className="text-black mt-1 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <div className="mt-8">
              <a
                href="https://calendly.com/premsharma786zx/30min"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex justify-center items-center text-center border-2 font-Karla font-bold text-sm py-3 px-2 rounded-lg transition-all duration-300 hover:scale-105 ${
                  isLight
                    ? "border-black text-black hover:bg-black hover:text-white"
                    : "border-white text-white hover:bg-white hover:text-black"
                }`}
              >
                Schedule a meeting!
              </a>
            </div>

          </div>

        ))}

      </div>

      {/* Bottom CTA */}
      <div className="max-w-4xl mx-auto text-center mt-20">

        <h2 className="font-Teko font-bold text-4xl sm:text-5xl">
          NEED A CUSTOM SUPPORT SOLUTION?
        </h2>

        <p className={`font-Karla mt-3 mb-7 ${
          isLight ? "text-gray-600" : "text-gray-400"
        }`}>
          Every business has different customer support requirements.
          Let's discuss your needs and build a solution that works for you.
        </p>

        <a
          href="https://calendly.com/premsharma786zx/30min"
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-3 px-9 py-3 rounded-full border-2 font-Karla font-bold transition-all duration-300 hover:scale-105 ${
            isLight
              ? "bg-black text-white border-black hover:bg-transparent hover:text-black"
              : "bg-white text-black border-white hover:bg-transparent hover:text-white"
          }`}
        >
          Let's Discuss
        </a>

      </div>

    </section>
  );
};

export default CustomerService;
