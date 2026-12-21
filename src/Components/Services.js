
import React, { useContext } from "react";
import {
  FaSearch,
  FaClipboardList,
  FaBook,
  FaHeadset,
  FaCheck,
  FaArrowRight,
  FaStackExchange,
  FaCloudMeatball
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { WebModeContext } from "./WebModeContext";

// Promotional industry tools section
const SkillsSection = ({ webMode, skills }) => {
  const isLight = webMode === "Light";

  return (
    <section className="w-full px-4 pb-16 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-6xl">

        <div className="mb-12 text-center">
          <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.25em] ${
            isLight ? "text-gray-500" : "text-gray-400"
          }`}>
            What I work with
          </p>

          <h2 className={`text-4xl font-bold tracking-wide sm:text-5xl ${
            isLight ? "text-gray-900" : "text-white"
          }`}>
            Promotional Industry Tools
          </h2>

          <p className={`mx-auto mt-4 max-w-xl text-base leading-7 ${
            isLight ? "text-gray-600" : "text-gray-300"
          }`}>
           Below are the tools my team and I have expertise in. But don't worry if you use different software. We're quick learners and can get up to speed with your tools within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">

          {skills.map((item, index) => (
            <div
              key={item.name}
              className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 ${
                isLight
                  ? "border-slate-900/10 bg-white/45 shadow-sm hover:border-slate-900/20 hover:bg-white/75 hover:shadow-xl"
                  : "border-white/10 bg-white/5 hover:border-cyan-200/30 hover:bg-white/10"
              }`}
            >

              <div className={`absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl transition-all duration-300 group-hover:scale-150 ${
                isLight ? "bg-cyan-200/30" : "bg-cyan-200/10"
              }`} />

              <div className="relative flex items-center justify-between">
                <h3 className={`font-Karla text-xl font-bold ${
                  isLight ? "text-gray-900" : "text-white"
                }`}>
                  {item.name}
                </h3>

                <span className={`font-Teko text-2xl ${
                  isLight ? "text-gray-300" : "text-gray-600"
                }`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className={`mt-4 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-16 ${
                isLight ? "bg-cyan-700" : "bg-cyan-300"
              }`} />

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};


const Services = () => {
  const { webMode } = useContext(WebModeContext);
  const isLight = webMode === "Light";

  const skills = [
    { name: "EssentOne" },
    { name: "Antera" },
    { name: "AimTech" },
    { name: "CommonSKU" },
    { name: "Asana" },
    { name: "ESP Plus" },
    { name: "Sage" },
    { name: "ShopWorks" },
    { name: "DC" }
  ];

  const services = [
    {
      number: "01",
      icon: <FaSearch />,
      title: "Research & Presentation",
      price: "1,440",
      features: [
        "Market & Competitor Research",
        "Business Research",
        "Data Collection & Analysis",
        "Professional Presentations",
        "Product & Vendor Research",
        // "9 hours per day",
        // "1 Hr Break"
      ]
    },
    {
      number: "02",
      icon: <FaClipboardList />,
      title: "Order Management",
      price: "1,440",
      features: [
        "Order Processing & Tracking",
        "Customer Communication",
        "Vendor Coordination",
        "Order Status Updates",
        "Issue Resolution & Follow-ups",
        // "9 hours per day",
        // "1 Hr Break"
      ]
    },
    {
      number: "03",
      icon: <FaBook />,
      title: "Bookkeeping & Admin",
      price: "1,440",
      features: [
        "Data Entry & Record Keeping",
        "Invoice Organisation",
        "Spreadsheet Management",
        "Document Management",
        "Administrative Assistance",
        // "9 hours per day",
        // "1 Hr Break"
      ]
    },
    {
      number: "04",
      icon: <FaHeadset />,
      title: "Hybrid Service (Customer Service Representative)",
      price: "2,690",
      features: [
        "Customer Support",
        "Email Management",
        "CRM Management",
        "Calls & Meeting Coordination",
        "Back-Office Operations",
        // "9 hours per day",
        // "1 Hr Break"
      ]
    },
//     {
//   number: "05",
//   icon: <FaHeadset />,
//   title: "Customer Support & Administration",
//   price: "1440",
//   features: [
//     "Customer Query Handling",
//     "Email & Inbox Management",
//     "CRM Management & Data Updates",
//     "Call Handling & Meeting Coordination",
//     "Order Processing & Follow-Ups",
//     "Back-Office & Administrative Support"
//   ]
// },
{
  number: "05",
  icon: <FaStackExchange />,
  title: "IT & Web Development Solutions",
  price: "1940",
  features: [
    "Business Process Automation",
    "Website Design & Development",
    "Website Maintenance & Management",
    "CRM Setup & Customization",
    "E-Commerce Store Management",
    "Website Content & Product Updates"
  ]
},
{
  number: "06",
  icon: <FaCloudMeatball />,
  title: "Social Media Management",
  price: "1040",
  features: [
    "Social Media Strategy & Management",
    "Creative Post & Content Design",
    "Instagram Account Management",
    "LinkedIn Page Management",
    "Social Media Advertising Campaigns",
    "Content Scheduling & Performance Monitoring"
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

      {/* Promotional Industry Skills */}
      <SkillsSection webMode={webMode} skills={skills} />

      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-14">

        <p className="font-Karla uppercase tracking-[3px] text-md font-bold text-amber-500 mb-5">
          CHOOSE YOUR PACKAGE
        </p>

        <h1 className="font-Karla font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
          Promotional Industry Services
        </h1>

        <p className={`font-Karla mt-5 text-base sm:text-lg max-w-3xl ${
          isLight ? "text-gray-600" : "text-gray-400"
        }`}>
          Professional business support, research, order management and
          administrative solutions to help your business operate smoothly.
        </p>

      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {services.map((service, index) => (

          <div
            key={service.number}
            className={`relative flex flex-col p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
              isLight
                ? "bg-[#fffaf2] border-[#e5d8c5] shadow-lg"
                : "bg-[#172326] border-gray-700 shadow-xl"
            } ${index >= 4 ? "lg:col-span-2" : "lg:col-span-1"}`}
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
          LOOKING FOR SOMETHING DIFFERENT?
        </h2>

        <p className={`font-Karla mt-3 mb-7 ${
          isLight ? "text-gray-600" : "text-gray-400"
        }`}>
          Every business has different requirements.
          Let's discuss your goals and find the right solution.
        </p>

        <Link
          to="/Purvish_Portfolio/LetsTalk"
          className={`inline-flex items-center gap-3 px-9 py-3 rounded-full border-2 font-Karla font-bold transition-all duration-300 hover:scale-105 ${
            isLight
              ? "bg-black text-white border-black hover:bg-transparent hover:text-black"
              : "bg-white text-black border-white hover:bg-transparent hover:text-white"
          }`}
        >
          Let's Connect
          <FaArrowRight />
        </Link>

      </div>

    </section>
  );
};

export default Services;
